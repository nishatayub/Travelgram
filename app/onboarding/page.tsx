'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface LocationSuggestion {
  name: string;
  city: string;
  country: string;
  lat: string;
  lon: string;
  formatted: string;
}

const popularDestinations = [
  'Paris, France', 'Tokyo, Japan', 'New York, USA', 'London, UK', 
  'Dubai, UAE', 'Barcelona, Spain', 'Rome, Italy', 'Bali, Indonesia',
  'Santorini, Greece', 'Maldives', 'Iceland', 'Switzerland',
  'Morocco', 'Thailand', 'Australia', 'New Zealand'
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [currentLocation, setCurrentLocation] = useState('');
  const [placesVisited, setPlacesVisited] = useState<string[]>([]);
  const [placesToVisit, setPlacesToVisit] = useState<string[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [geoSuggestions, setGeoSuggestions] = useState<LocationSuggestion[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [currentStep1Input, setCurrentStep1Input] = useState('');
  const [step1Suggestions, setStep1Suggestions] = useState<LocationSuggestion[]>([]);

  // Fetch real location suggestions from geocoding API
  const fetchLocationSuggestions = async (query: string, isStep1 = false) => {
    if (query.length < 2) {
      if (isStep1) {
        setStep1Suggestions([]);
      } else {
        setGeoSuggestions([]);
      }
      return;
    }

    setIsLoadingSuggestions(true);
    try {
      const response = await fetch(`/api/geocode?query=${encodeURIComponent(query)}`);
      const data = await response.json();
      
      if (isStep1) {
        setStep1Suggestions(data.suggestions || []);
      } else {
        setGeoSuggestions(data.suggestions || []);
        // Also include popular destinations
        const filtered = popularDestinations.filter(dest =>
          dest.toLowerCase().includes(query.toLowerCase())
        );
        setSuggestions(filtered);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  const handleSearch = (value: string, type: 'visited' | 'tovisit') => {
    setSearchInput(value);
    fetchLocationSuggestions(value, false);
  };

  const handleStep1Input = (value: string) => {
    setCurrentStep1Input(value);
    setCurrentLocation(value);
    fetchLocationSuggestions(value, true);
  };

  const addPlace = (place: string, type: 'visited' | 'tovisit') => {
    if (type === 'visited' && !placesVisited.includes(place)) {
      setPlacesVisited([...placesVisited, place]);
    } else if (type === 'tovisit' && !placesToVisit.includes(place)) {
      setPlacesToVisit([...placesToVisit, place]);
    }
    setSearchInput('');
    setSuggestions([]);
    setGeoSuggestions([]);
  };

  const removePlace = (place: string, type: 'visited' | 'tovisit') => {
    if (type === 'visited') {
      setPlacesVisited(placesVisited.filter(p => p !== place));
    } else {
      setPlacesToVisit(placesToVisit.filter(p => p !== place));
    }
  };

  const handleComplete = () => {
    // Save preferences to localStorage for now
    localStorage.setItem('userPreferences', JSON.stringify({
      currentLocation,
      placesVisited,
      placesToVisit
    }));
    router.push('/explore');
  };

  return (
    <div className="min-h-screen bg-[#E8E6E1] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-8 md:p-12">
        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mb-8">
          <div className={`h-2 w-16 rounded-full ${step >= 1 ? 'bg-[#3b604a]' : 'bg-gray-300'}`}></div>
          <div className={`h-2 w-16 rounded-full ${step >= 2 ? 'bg-[#3b604a]' : 'bg-gray-300'}`}></div>
          <div className={`h-2 w-16 rounded-full ${step >= 3 ? 'bg-[#3b604a]' : 'bg-gray-300'}`}></div>
        </div>

        {/* Step 1: Current Location */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-[#2c2c2c] mb-2">Welcome to Travelgram!</h2>
              <p className="text-[#6c6c6c]">Let&apos;s personalize your experience</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2c2c2c] mb-2">
                Where do you currently live?
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={currentLocation}
                  onChange={(e) => handleStep1Input(e.target.value)}
                  placeholder="Start typing your city..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b604a] text-[#2c2c2c]"
                  autoComplete="off"
                />
                
                {/* Suggestions dropdown */}
                {step1Suggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {step1Suggestions.map((suggestion, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setCurrentLocation(suggestion.formatted);
                          setCurrentStep1Input(suggestion.formatted);
                          setStep1Suggestions([]);
                        }}
                        className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-0"
                      >
                        <div className="font-medium text-[#2c2c2c]">{suggestion.city}</div>
                        <div className="text-sm text-[#6c6c6c]">{suggestion.formatted}</div>
                      </div>
                    ))}
                  </div>
                )}
                
                {isLoadingSuggestions && (
                  <div className="absolute right-3 top-3">
                    <div className="animate-spin h-6 w-6 border-2 border-[#3b604a] border-t-transparent rounded-full"></div>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!currentLocation.trim()}
              className="w-full bg-[#3b604a] text-white py-3 rounded-lg hover:bg-[#2d4a38] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        )}

        {/* Step 2: Places Visited */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-[#2c2c2c] mb-2">Where have you been?</h2>
              <p className="text-[#6c6c6c]">Add places you&apos;ve visited (optional)</p>
            </div>

            <div className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearch(e.target.value, 'visited')}
                placeholder="Search destinations..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b604a] text-[#2c2c2c]"
                autoComplete="off"
              />
              
              {/* Real-time geocoding suggestions */}
              {geoSuggestions.length > 0 && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  <div className="px-3 py-2 bg-gray-50 text-xs text-[#6c6c6c] font-medium border-b">
                    Location Suggestions
                  </div>
                  {geoSuggestions.map((suggestion, idx) => (
                    <div
                      key={idx}
                      onClick={() => addPlace(suggestion.formatted, 'visited')}
                      className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100"
                    >
                      <div className="font-medium text-[#2c2c2c]">
                        {suggestion.city}
                      </div>
                      <div className="text-sm text-[#6c6c6c]">{suggestion.formatted}</div>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Popular destinations fallback */}
              {suggestions.length > 0 && geoSuggestions.length === 0 && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                  <div className="px-3 py-2 bg-gray-50 text-xs text-[#6c6c6c] font-medium border-b">
                    Popular Destinations
                  </div>
                  {suggestions.map((dest) => (
                    <div
                      key={dest}
                      onClick={() => addPlace(dest, 'visited')}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-[#2c2c2c]"
                    >
                      {dest}
                    </div>
                  ))}
                </div>
              )}
              
              {isLoadingSuggestions && (
                <div className="absolute right-3 top-3">
                  <div className="animate-spin h-6 w-6 border-2 border-[#3b604a] border-t-transparent rounded-full"></div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 min-h-[60px]">
              {placesVisited.map((place) => (
                <span
                  key={place}
                  className="inline-flex items-center gap-2 bg-[#3b604a] text-white px-4 py-2 rounded-full text-sm"
                >
                  {place}
                  <button
                    onClick={() => removePlace(place, 'visited')}
                    className="hover:text-gray-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border border-gray-300 text-[#2c2c2c] py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 bg-[#3b604a] text-white py-3 rounded-lg hover:bg-[#2d4a38] transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Places to Visit */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-[#2c2c2c] mb-2">Where do you want to go?</h2>
              <p className="text-[#6c6c6c]">Add your dream destinations</p>
            </div>

            <div className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearch(e.target.value, 'tovisit')}
                placeholder="Search destinations..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b604a] text-[#2c2c2c]"
                autoComplete="off"
              />
              
              {/* Real-time geocoding suggestions */}
              {geoSuggestions.length > 0 && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  <div className="px-3 py-2 bg-gray-50 text-xs text-[#6c6c6c] font-medium border-b">
                    Location Suggestions
                  </div>
                  {geoSuggestions.map((suggestion, idx) => (
                    <div
                      key={idx}
                      onClick={() => addPlace(suggestion.formatted, 'tovisit')}
                      className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100"
                    >
                      <div className="font-medium text-[#2c2c2c]">
                        {suggestion.city}
                      </div>
                      <div className="text-sm text-[#6c6c6c]">{suggestion.formatted}</div>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Popular destinations fallback */}
              {suggestions.length > 0 && geoSuggestions.length === 0 && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                  <div className="px-3 py-2 bg-gray-50 text-xs text-[#6c6c6c] font-medium border-b">
                    Popular Destinations
                  </div>
                  {suggestions.map((dest) => (
                    <div
                      key={dest}
                      onClick={() => addPlace(dest, 'tovisit')}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-[#2c2c2c]"
                    >
                      {dest}
                    </div>
                  ))}
                </div>
              )}
              
              {isLoadingSuggestions && (
                <div className="absolute right-3 top-3">
                  <div className="animate-spin h-6 w-6 border-2 border-[#3b604a] border-t-transparent rounded-full"></div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 min-h-[60px]">
              {placesToVisit.map((place) => (
                <span
                  key={place}
                  className="inline-flex items-center gap-2 bg-[#3b604a] text-white px-4 py-2 rounded-full text-sm"
                >
                  {place}
                  <button
                    onClick={() => removePlace(place, 'tovisit')}
                    className="hover:text-gray-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border border-gray-300 text-[#2c2c2c] py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 bg-[#3b604a] text-white py-3 rounded-lg hover:bg-[#2d4a38] transition-colors"
              >
                Complete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
