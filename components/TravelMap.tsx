'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default marker icon issue
if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  });
}

interface TravelEntry {
  id: string;
  location: string;
  lat: number;
  lon: number;
  date: string;
  notes?: string;
  photos?: string[];
  city: string;
  country: string;
}

interface TravelMapProps {
  entries: TravelEntry[];
  onMarkerClick: (entry: TravelEntry) => void;
}

export default function TravelMap({ entries, onMarkerClick }: TravelMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current).setView([20, 0], 2);
    mapRef.current = map;

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add markers for each entry
    entries.forEach((entry) => {
      const hasNotes = !!(entry.notes || entry.photos?.length);
      
      // Create custom icon
      const iconHtml = hasNotes
        ? `<div style="position: relative; width: 40px; height: 40px;">
            <div style="width: 40px; height: 40px; background: #3b604a; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 18px;">
              U
            </div>
            <div style="position: absolute; bottom: -2px; right: -2px; width: 18px; height: 18px; background: #f59e0b; border-radius: 50%; border: 2px solid white;"></div>
          </div>`
        : `<div style="width: 40px; height: 40px; background: #3b604a; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 18px;">
            U
          </div>`;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'custom-marker',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const marker = L.marker([entry.lat, entry.lon], { icon })
        .addTo(map)
        .on('click', () => onMarkerClick(entry));

      // Add popup
      const popupContent = `
        <div style="text-align: center; min-width: 150px;">
          <h4 style="font-weight: bold; color: #2c2c2c; margin: 0 0 4px 0;">${entry.city}</h4>
          <p style="font-size: 14px; color: #6c6c6c; margin: 0 0 4px 0;">${entry.country}</p>
          <p style="font-size: 12px; color: #6c6c6c; margin: 0;">${new Date(entry.date).toLocaleDateString()}</p>
          ${hasNotes ? '<p style="font-size: 12px; color: #f59e0b; margin: 8px 0 0 0;">Has journal entry</p>' : ''}
        </div>
      `;
      marker.bindPopup(popupContent);
    });

    // Adjust map view if there are entries
    if (entries.length > 0) {
      const bounds = L.latLngBounds(entries.map(e => [e.lat, e.lon]));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 5 });
    }
  }, [entries, onMarkerClick]);

  return <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }} />;
}
