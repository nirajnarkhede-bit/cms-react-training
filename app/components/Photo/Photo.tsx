'use client';

import Image from 'next/image';
import Button from '../Button/Button';
import styles from './Photo.module.css';

interface Rating {
  rate: number;
  count: number;
}

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

interface PhotoProps {
  photo: Product;
}

export default function Photo({ photo }: PhotoProps) {
  const handleViewMore = () => {
    console.log('View more details for product:', photo.id);
  };

  const handleAddToCart = () => {
    console.log('Added to cart:', photo.id);
  };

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
        <Button variant="secondary" onClick={handleAddToCart}>
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
