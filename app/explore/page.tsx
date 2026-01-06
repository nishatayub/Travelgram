'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface Post {
  id: string | number;
  type: 'image' | 'video';
  src: string;
  title: string;
  location: string;
  user: string;
  username?: string;
  likes: string | number;
  height: number;
}

// Fallback local posts
const localPosts: Post[] = [
  { id: 1, type: 'image', src: '/images/p1.jpg', title: 'Mountain Peaks', location: 'Swiss Alps', user: 'john_doe', likes: '1.2K', height: 400 },
  { id: 2, type: 'video', src: '/videos/p1.mp4', title: 'Sunset Paradise', location: 'Santorini, Greece', user: 'emma_travels', likes: '2.4K', height: 500 },
  { id: 3, type: 'image', src: '/images/p2.jpg', title: 'City Lights', location: 'Tokyo, Japan', user: 'alex_adventure', likes: '3.1K', height: 300 },
  { id: 4, type: 'image', src: '/images/p3.jpg', title: 'Hidden Gems', location: 'Bali, Indonesia', user: 'maya_explorer', likes: '1.8K', height: 450 },
  { id: 5, type: 'video', src: '/videos/p2.mp4', title: 'Urban Vibes', location: 'New York, USA', user: 'liam_wanderer', likes: '4.2K', height: 500 },
  { id: 6, type: 'image', src: '/images/p4.jpg', title: 'Beach Escape', location: 'Maldives', user: 'sarah_travel', likes: '2.9K', height: 400 },
];

export default function ExplorePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [preferences, setPreferences] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [travelMode, setTravelMode] = useState(false);

  useEffect(() => {
    const loadPersonalizedContent = async () => {
      // Load user preferences
      const prefs = localStorage.getItem('userPreferences');
      if (prefs) {
        setPreferences(JSON.parse(prefs));
        const parsedPrefs = JSON.parse(prefs);
        
        // Fetch photos from Unsplash based on user's interests
        await fetchPhotosForLocations(parsedPrefs);
      } else {
        // No preferences, show local posts
        setPosts(localPosts);
        setLoading(false);
      }
    };

    // Load travel mode status
    const mode = localStorage.getItem('travelMode');
    setTravelMode(mode === 'true');

    loadPersonalizedContent();
  }, []);

  const toggleTravelMode = () => {
    const newMode = !travelMode;
    setTravelMode(newMode);
    localStorage.setItem('travelMode', newMode.toString());
  };

  const fetchPhotosForLocations = async (prefs: any) => {
    try {
      const allLocations = [
        ...(prefs.placesToVisit || []),
        ...(prefs.placesVisited || []),
      ];

      if (allLocations.length === 0) {
        setPosts(localPosts);
        setLoading(false);
        return;
      }

      // Fetch photos for each location
      const photoPromises = allLocations.slice(0, 5).map(async (location: string) => {
        try {
          const response = await fetch(`/api/photos?location=${encodeURIComponent(location)}`);
          const data = await response.json();
          return data.photos || [];
        } catch (error) {
          console.error(`Error fetching photos for ${location}:`, error);
          return [];
        }
      });

      const photoResults = await Promise.all(photoPromises);
      const allPhotos = photoResults.flat();

      if (allPhotos.length > 0) {
        // Convert Unsplash photos to Post format
        const unsplashPosts: Post[] = allPhotos.map((photo: any, index: number) => ({
          id: photo.id,
          type: 'image' as const,
          src: photo.url,
          title: photo.description || 'Beautiful destination',
          location: photo.location,
          user: photo.user,
          username: photo.username,
          likes: photo.likes,
          height: [300, 350, 400, 450, 500][index % 5], // Vary heights for masonry
        }));

        // Mix with local posts
        setPosts([...unsplashPosts, ...localPosts]);
      } else {
        // Fallback to local posts if API fails
        setPosts(localPosts);
      }
    } catch (error) {
      console.error('Error loading personalized content:', error);
      setPosts(localPosts);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#E8E6E1] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-[#3b604a] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-[#6c6c6c]">Loading your personalized feed...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E8E6E1]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Travel Mode Toggle - Always at Top */}
          <div className="mb-4 flex items-center justify-center">
            <div className={`flex items-center gap-3 px-6 py-3 rounded-full transition-all ${
              travelMode ? 'bg-[#f0f9f4] border-2 border-[#3b604a]' : 'bg-gray-100'
            }`}>
              <div className="flex items-center gap-4">
                <div>
                  <h3 className="font-semibold text-[#2c2c2c] text-sm">Travel Mode</h3>
                  <p className="text-xs text-[#6c6c6c]">
                    {travelMode ? 'Journaling enabled' : 'Enable to create travel journals'}
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={travelMode}
                    onChange={toggleTravelMode}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#3b604a]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3b604a]"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-[#3b604a]">Travelgram</h1>
            
            <div className="flex-1 max-w-2xl mx-8">
              <input
                type="text"
                placeholder="Search destinations, places, or users..."
                className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#3b604a] text-[#2c2c2c]"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div 
                onClick={() => window.location.href = '/profile'}
                className="w-10 h-10 bg-[#3b604a] rounded-full flex items-center justify-center text-white font-bold cursor-pointer hover:bg-[#2d4a38] transition-colors"
              >
                U
              </div>
            </div>
          </div>

          {/* Personalization notice */}
          {preferences && (
            <div className="mt-3 text-sm text-[#6c6c6c]">
              Showing posts from {preferences.currentLocation} and places you want to visit
            </div>
          )}
        </div>
      </header>

      {/* Masonry Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="break-inside-avoid mb-6 group cursor-pointer"
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                {/* Media */}
                <div className="relative overflow-hidden">
                  {post.type === 'image' ? (
                    <div className="relative" style={{ height: `${post.height}px` }}>
                      <Image
                        src={post.src}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <video
                      className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      style={{ height: `${post.height}px` }}
                      autoPlay
                      loop
                      muted
                      playsInline
                    >
                      <source src={post.src} type="video/mp4" />
                    </video>
                  )}
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button className="bg-white text-[#3b604a] px-6 py-2 rounded-full font-semibold transform scale-90 group-hover:scale-100 transition-transform">
                      Save
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-bold text-[#2c2c2c] mb-1">{post.title}</h3>
                  <p className="text-sm text-[#6c6c6c] mb-2">{post.location}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[#3b604a] rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {post.user[0].toUpperCase()}
                      </div>
                      <span className="text-sm text-[#6c6c6c]">@{post.user}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-[#6c6c6c]">
                      <span className="text-red-500">♥</span>
                      {post.likes}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
