import { useState, useEffect } from 'react';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface UseFetchPhotosReturn {
  photos: Product[];
  loading: boolean;
  error: string | null;
}

interface ComicVineResponse {
  results: Array<{
    id: number;
    name: string;
    issue_number: string;
    volume?: {
      name: string;
    };
    image?: {
      original_url: string;
    };
    description?: string;
  }>;
  error: string;
}

export function useFetchPhotos(): UseFetchPhotosReturn {
  const [photos, setPhotos] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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
          throw new Error(`API error: ${response.status}`);
        }
        
        const data: ComicVineResponse = await response.json();
        
        if (data.error === 'OK' && data.results) {
          const transformedData: Product[] = data.results.map((comic) => ({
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
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch comics';
        console.error('Fetch error:', err);
        setError(errorMessage);
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchComics();
  }, []);

  return { photos, loading, error };
}
