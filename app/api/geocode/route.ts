import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('query');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  try {
    // Using Nominatim (OpenStreetMap) - free geocoding API
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'Travelgram App',
        },
      }
    );

    const data = await response.json();

    // Format the results to show city, country
    const suggestions = data.map((item: any) => ({
      name: item.display_name,
      city: item.address?.city || item.address?.town || item.address?.village || item.name,
      country: item.address?.country,
      lat: item.lat,
      lon: item.lon,
      formatted: `${item.address?.city || item.address?.town || item.name}, ${item.address?.country}`,
    }));

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error('Geocoding error:', error);
    return NextResponse.json({ error: 'Failed to fetch location suggestions' }, { status: 500 });
  }
}
