'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface UserProfile {
  name: string;
  username: string;
  profileImage?: string;
  followers: number;
  following: number;
  countriesVisited: number;
  citiesVisited: number;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'posts' | 'map'>('posts');
  const [preferences, setPreferences] = useState<any>(null);

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem('user');
    const prefs = localStorage.getItem('userPreferences');
    
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser({
        ...parsedUser,
        followers: 0,
        following: 0,
        countriesVisited: 0,
        citiesVisited: 0,
      });
    }

    if (prefs) {
      const parsedPrefs = JSON.parse(prefs);
      setPreferences(parsedPrefs);
      
      // Calculate countries visited
      const visited = parsedPrefs.placesVisited || [];
      const countries = new Set(visited.map((place: string) => {
        const parts = place.split(',');
        return parts[parts.length - 1]?.trim();
      }));
      
      if (user) {
        setUser({
          ...user,
          countriesVisited: countries.size,
          citiesVisited: visited.length,
        });
      }
    }
  }, []);

  const handleViewMap = () => {
    router.push('/profile/map');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#E8E6E1] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-[#3b604a] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-[#6c6c6c]">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E8E6E1]">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/explore')}
              className="flex items-center gap-2 text-[#6c6c6c] hover:text-[#3b604a]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <h1 className="text-xl font-bold text-[#3b604a]">Profile</h1>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Profile Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Picture */}
            <div className="w-32 h-32 bg-[#3b604a] rounded-full flex items-center justify-center text-white text-4xl font-bold flex-shrink-0">
              {user.name?.[0]?.toUpperCase() || 'U'}
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold text-[#2c2c2c] mb-2">{user.name}</h2>
              <p className="text-[#6c6c6c] mb-4">@{user.username}</p>

              {/* Stats */}
              <div className="flex gap-8 justify-center md:justify-start mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#2c2c2c]">{user.followers}</div>
                  <div className="text-sm text-[#6c6c6c]">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#2c2c2c]">{user.following}</div>
                  <div className="text-sm text-[#6c6c6c]">Following</div>
                </div>
                <div 
                  className="text-center cursor-pointer hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"
                  onClick={handleViewMap}
                >
                  <div className="text-2xl font-bold text-[#3b604a] flex items-center gap-2 justify-center">
                    {user.countriesVisited}
                  </div>
                  <div className="text-sm text-[#6c6c6c]">Countries Visited</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 justify-center md:justify-start">
                <button className="px-6 py-2 bg-[#3b604a] text-white rounded-full font-semibold hover:bg-[#2d4a38] transition-colors">
                  Edit Profile
                </button>
                <button 
                  onClick={handleViewMap}
                  className="px-6 py-2 border-2 border-[#3b604a] text-[#3b604a] rounded-full font-semibold hover:bg-[#3b604a] hover:text-white transition-colors"
                >
                  View Travel Map
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Travel Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-2xl font-bold text-[#2c2c2c] mb-1">{user.citiesVisited}</div>
            <div className="text-sm text-[#6c6c6c]">Cities Explored</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-2xl font-bold text-[#2c2c2c] mb-1">0</div>
            <div className="text-sm text-[#6c6c6c]">Posts</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-2xl font-bold text-[#2c2c2c] mb-1">0</div>
            <div className="text-sm text-[#6c6c6c]">Travel Journals</div>
          </div>
        </div>

        {/* Places Section */}
        {preferences && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-bold text-[#2c2c2c] mb-4">My Travel Journey</h3>
            
            {preferences.placesVisited && preferences.placesVisited.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-[#6c6c6c] mb-3">Places I've Been</h4>
                <div className="flex flex-wrap gap-2">
                  {preferences.placesVisited.map((place: string, idx: number) => (
                    <span
                      key={idx}
                      className="bg-[#3b604a] text-white px-4 py-2 rounded-full text-sm"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {preferences.placesToVisit && preferences.placesToVisit.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-[#6c6c6c] mb-3">Bucket List</h4>
                <div className="flex flex-wrap gap-2">
                  {preferences.placesToVisit.map((place: string, idx: number) => (
                    <span
                      key={idx}
                      className="bg-gray-200 text-[#2c2c2c] px-4 py-2 rounded-full text-sm"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex border-b">
            <button
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'posts'
                  ? 'text-[#3b604a] border-b-2 border-[#3b604a]'
                  : 'text-[#6c6c6c] hover:text-[#3b604a]'
              }`}
              onClick={() => setActiveTab('posts')}
            >
              Posts
            </button>
            <button
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'map'
                  ? 'text-[#3b604a] border-b-2 border-[#3b604a]'
                  : 'text-[#6c6c6c] hover:text-[#3b604a]'
              }`}
              onClick={() => setActiveTab('map')}
            >
              Travel Map
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'posts' && (
              <div className="text-center py-12">
                <p className="text-[#6c6c6c] text-lg">No posts yet</p>
                <p className="text-[#6c6c6c] text-sm mt-2">Start sharing your travel adventures!</p>
              </div>
            )}

            {activeTab === 'map' && (
              <div className="text-center py-12">
                <p className="text-[#6c6c6c] text-lg mb-4">Interactive travel map coming soon!</p>
                <button
                  onClick={handleViewMap}
                  className="px-6 py-3 bg-[#3b604a] text-white rounded-full font-semibold hover:bg-[#2d4a38] transition-colors"
                >
                  View Full Map
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
