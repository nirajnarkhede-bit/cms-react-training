'use client';

import Image from 'next/image';
import Button from '../Button/Button';
import styles from './Photo.module.css';
import type { Product } from '@/app/hooks/useFavorites';

interface PhotoProps {
  photo: Product;
  isFavorited: (productId: number) => boolean;
  addFavorite: (product: Product) => boolean;
  removeFavorite: (productId: number) => void;
  isFavoriteLimitReached: boolean;
}

export default function Photo({ 
  photo, 
  isFavorited, 
  addFavorite, 
  removeFavorite, 
  isFavoriteLimitReached 
}: PhotoProps) {
  const isCurrentlyFavorited = isFavorited(photo.id);

  const handleViewMore = () => {
    console.log('View more details for product:', photo.id);
  };

  const handleAddToCart = () => {
    console.log('Added to cart:', photo.id);
  };

  const handleToggleFavorite = () => {
    if (isCurrentlyFavorited) {
      removeFavorite(photo.id);
    } else {
      addFavorite(photo);
    }
  };

  const isFavoriteButtonDisabled = isFavoriteLimitReached && !isCurrentlyFavorited;

  return (
    <div className={styles.photoCard}>
      <div className={styles.imageContainer}>
        <Image
          src={photo.image}
          alt={photo.title}
          width={150}
          height={150}
          className={styles.image}
          priority={false}
        />
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{photo.title}</h3>
        <p className={styles.price}>${photo.price}</p>
      </div>
      
      <div className={styles.actions}>
        <Button variant="primary" onClick={handleViewMore}>
          View
        </Button>
        <button
          onClick={handleToggleFavorite}
          disabled={isFavoriteButtonDisabled}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: isCurrentlyFavorited ? '#ff6b6b' : '#e0e0e0',
            color: isCurrentlyFavorited ? 'white' : '#333',
            cursor: isFavoriteButtonDisabled ? 'not-allowed' : 'pointer',
            fontWeight: '600',
            fontSize: '14px',
            transition: 'all 0.2s',
            opacity: isFavoriteButtonDisabled ? 0.5 : 1,
          }}
          onMouseEnter={(e) => {
            if (!isFavoriteButtonDisabled) {
              e.currentTarget.style.backgroundColor = isCurrentlyFavorited ? '#ff5252' : '#d0d0d0';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = isCurrentlyFavorited ? '#ff6b6b' : '#e0e0e0';
          }}
          title={isFavoriteButtonDisabled ? 'Favorites limit reached (10/10)' : ''}
        >
          {isCurrentlyFavorited ? '♥ Favorited' : '♡ Favorite'}
        </button>
      </div>
    </div>
  );
}
