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

interface UseFavoritesReturn {
  favorites: Product[];
  isFavorited: (productId: number) => boolean;
  addFavorite: (product: Product) => boolean;
  removeFavorite: (productId: number) => void;
  isFavoriteLimitReached: boolean;
  favoritesCount: number;
  clearFavorites: () => void;
}

const FAVORITES_STORAGE_KEY = 'cms_favorites';
const MAX_FAVORITES = 10;

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load favorites from LocalStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setFavorites(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error('Failed to load favorites from LocalStorage:', error);
      setFavorites([]);
    }
    setIsLoaded(true);
  }, []);

  // Save favorites to LocalStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
      } catch (error) {
        console.error('Failed to save favorites to LocalStorage:', error);
      }
    }
  }, [favorites, isLoaded]);

  const isFavorited = (productId: number): boolean => {
    return favorites.some((fav) => fav.id === productId);
  };

  const addFavorite = (product: Product): boolean => {
    if (favorites.length >= MAX_FAVORITES) {
      return false;
    }

    if (!isFavorited(product.id)) {
      setFavorites((prev) => [...prev, product]);
    }
    return true;
  };

  const removeFavorite = (productId: number): void => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== productId));
  };

  const clearFavorites = (): void => {
    setFavorites([]);
  };

  const isFavoriteLimitReached = favorites.length >= MAX_FAVORITES;
  const favoritesCount = favorites.length;

  return {
    favorites,
    isFavorited,
    addFavorite,
    removeFavorite,
    isFavoriteLimitReached,
    favoritesCount,
    clearFavorites,
  };
}
