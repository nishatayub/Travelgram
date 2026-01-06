import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const location = searchParams.get('location');

  if (!location) {
    return NextResponse.json({ error: 'Location parameter is required' }, { status: 400 });
  }

  try {
    // Using Unsplash API for high-quality photos
    const accessKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
    
    if (!accessKey || accessKey === 'your-unsplash-access-key-here') {
      // Fallback: return placeholder data if no API key
      return NextResponse.json({
        photos: [],
        message: 'Unsplash API key not configured. Add your key to .env file.',
      });
    }

    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(location)}&per_page=20&orientation=portrait`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      }
    );

    const data = await response.json();

    const photos = data.results?.map((photo: any) => ({
      id: photo.id,
      url: photo.urls.regular,
      thumb: photo.urls.small,
      location: location,
      user: photo.user.name,
      username: photo.user.username,
      likes: photo.likes,
      description: photo.description || photo.alt_description,
    })) || [];

    return NextResponse.json({ photos });
  } catch (error) {
    console.error('Photo fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch photos' }, { status: 500 });
  }
}
