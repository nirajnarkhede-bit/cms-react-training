import { useState, useEffect } from 'react';

export function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComics = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/comics', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!response.ok) {
          throw new Error('API error: ' + response.status);
        }
        
        const data = await response.json();
        
        if (data.error === 'OK' && data.results) {
          const transformedData = data.results.map((comic) => ({
            id: comic.id,
            title: (comic.volume?.name || 'Unknown') + ' #' + comic.issue_number,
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
