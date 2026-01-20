import { useState, useEffect } from 'react';

const API_KEY = process.env.NEXT_PUBLIC_COMIC_VINE_API_KEY;
const BASE_URL = 'https://comicvine.gamespot.com/api';

export function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComics = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch a list of recent comic issues from ComicVine API
        const response = await fetch(
          `${BASE_URL}/issues/?api_key=${API_KEY}&format=json&field_list=id,name,issue_number,volume,image,cover_date,description&limit=20&sort=cover_date:desc`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'CMSReactTraining/1.0'
            },
          }
        );
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error === 'OK' && data.results) {
          // Transform ComicVine data to match our Product interface
          const transformedData = data.results.map((comic) => ({
            id: comic.id,
            title: `${comic.volume?.name || 'Unknown'} #${comic.issue_number}`,
            price: Math.floor(Math.random() * 10) + 2.99,
            description: comic.description || 'No description available',
            category: comic.volume?.name || 'Comics',
            image: comic.image?.original_url || 'https://via.placeholder.com/150',
            rating: {
              rate: Math.floor(Math.random() * 3) + 3,
              count: Math.floor(Math.random() * 100)
            }
          }));
          
          setPhotos(transformedData);
        } else {
          throw new Error(data.error || 'Failed to fetch comics');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message || 'Failed to fetch comics');
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchComics();
  }, []);

  return { photos, loading, error };
}
