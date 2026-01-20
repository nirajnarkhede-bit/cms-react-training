import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const API_KEY = process.env.NEXT_PUBLIC_COMIC_VINE_API_KEY;
  const BASE_URL = 'https://comicvine.gamespot.com/api';

  if (!API_KEY) {
    return NextResponse.json(
      { error: 'API key not configured' },
      { status: 500 }
    );
  }

  try {
    const url = ${BASE_URL}/issues/?api_key=&format=json&field_list=id,name,issue_number,volume,image,cover_date,description&limit=20&sort=cover_date:desc;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'CMSReactTraining/1.0'
      }
    });

    if (!response.ok) {
      throw new Error(ComicVine API error: );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch comics' },
      { status: 500 }
    );
  }
}
