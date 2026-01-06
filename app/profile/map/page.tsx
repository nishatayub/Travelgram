'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

// Dynamically import map to avoid SSR issues
const MapComponent = dynamic(() => import('@/components/TravelMap'), {
  ssr: false,
  loading: () => (
    <div className="h-screen flex items-center justify-center bg-[#E8E6E1]">
      <div className="text-center">
        <div className="animate-spin h-12 w-12 border-4 border-[#3b604a] border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-[#6c6c6c]">Loading map...</p>
      </div>
    </div>
  ),
});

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

export default function MapPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<TravelEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<TravelEntry | null>(null);
  const [showJournalModal, setShowJournalModal] = useState(false);
  const [travelMode, setTravelMode] = useState(false);

  useEffect(() => {
    // Load travel entries from localStorage
    const stored = localStorage.getItem('travelEntries');
    if (stored) {
      setEntries(JSON.parse(stored));
    }

    // Load travel mode status
    const mode = localStorage.getItem('travelMode');
    setTravelMode(mode === 'true');
  }, []);

  const handleMarkerClick = (entry: TravelEntry) => {
    setSelectedEntry(entry);
    setShowJournalModal(true);
  };

  const handleAddJournal = () => {
    if (!travelMode) {
      alert('Please enable Travel Mode to create journal entries');
      return;
    }
    router.push('/profile/map/journal/new');
  };

  return (
    <div className="relative h-screen">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-white shadow-md">
        <div className="px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/profile')}
            className="flex items-center gap-2 text-[#6c6c6c] hover:text-[#3b604a]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-xl font-bold text-[#3b604a]">My Travel Map</h1>
          <button
            onClick={handleAddJournal}
            disabled={!travelMode}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              travelMode
                ? 'bg-[#3b604a] text-white hover:bg-[#2d4a38]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            title={!travelMode ? 'Enable Travel Mode to create journals' : 'Create new journal entry'}
          >
            + Journal
          </button>
        </div>
      </div>

      {/* Map */}
      <div className="h-full pt-16">
        <MapComponent 
          entries={entries} 
          onMarkerClick={handleMarkerClick}
        />
      </div>

      {/* Journal Modal */}
      {showJournalModal && selectedEntry && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-[#2c2c2c]">{selectedEntry.city}</h3>
                  <p className="text-[#6c6c6c]">{selectedEntry.country}</p>
                  <p className="text-sm text-[#6c6c6c] mt-1">
                    {new Date(selectedEntry.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <button
                  onClick={() => setShowJournalModal(false)}
                  className="text-[#6c6c6c] hover:text-[#2c2c2c]"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {selectedEntry.notes && (
                <div className="mb-6">
                  <h4 className="font-semibold text-[#2c2c2c] mb-2">Notes</h4>
                  <p className="text-[#6c6c6c] whitespace-pre-wrap">{selectedEntry.notes}</p>
                </div>
              )}

              {selectedEntry.photos && selectedEntry.photos.length > 0 && (
                <div>
                  <h4 className="font-semibold text-[#2c2c2c] mb-3">Photos</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedEntry.photos.map((photo, idx) => (
                      <div key={idx} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                        <img src={photo} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!selectedEntry.notes && (!selectedEntry.photos || selectedEntry.photos.length === 0) && (
                <div className="text-center py-8">
                  <p className="text-[#6c6c6c] mb-4">No journal entry for this location yet.</p>
                  {travelMode ? (
                    <button
                      onClick={() => {
                        setShowJournalModal(false);
                        router.push(`/profile/map/journal/new?location=${selectedEntry.location}`);
                      }}
                      className="px-6 py-2 bg-[#3b604a] text-white rounded-full font-semibold hover:bg-[#2d4a38] transition-colors"
                    >
                      Add Journal Entry
                    </button>
                  ) : (
                    <p className="text-sm text-[#f59e0b]">Enable Travel Mode to add journal entries</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {entries.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center bg-white p-8 rounded-lg shadow-lg pointer-events-auto max-w-md">
            <h3 className="text-xl font-bold text-[#2c2c2c] mb-2">No travel entries yet</h3>
            <p className="text-[#6c6c6c] mb-6">
              Start documenting your travels! {!travelMode && 'Enable Travel Mode and '}Add journal entries with photos and notes.
            </p>
            {travelMode ? (
              <button
                onClick={handleAddJournal}
                className="px-6 py-3 bg-[#3b604a] text-white rounded-full font-semibold hover:bg-[#2d4a38] transition-colors"
              >
                Create First Entry
              </button>
            ) : (
              <p className="text-sm text-[#f59e0b] bg-[#fff7ed] px-4 py-3 rounded-lg">
                Enable Travel Mode in the Explore page to start journaling
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
