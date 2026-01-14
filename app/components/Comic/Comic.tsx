'use client';

import Image from 'next/image';
import Button from '../Button/Button';
import Detail from '../Detail/Detail';
import styles from './Comic.module.css';

interface Creator {
  resourceURI: string;
  name: string;
  role: string;
}

interface Comic {
  id: number;
  title: string;
  issueNumber: number;
  publishDate: string;
  creators: Creator[];
  thumbnail: string;
}

interface ComicProps {
  comic: Comic;
}

export default function ComicComponent({ comic }: ComicProps) {
  const handleViewMore = () => {
    console.log('View more details for comic:', comic.id);
  };

  const handleAddToCart = () => {
    console.log('Added to cart:', comic.id);
  };

  return (
    <div className={styles.comicCard}>
      <div className={styles.imageContainer}>
        <Image
          src={comic.thumbnail}
          alt={comic.title}
          width={200}
          height={300}
          className={styles.image}
          priority={false}
        />
      </div>
      
      <Detail
        title={comic.title}
        issueNumber={comic.issueNumber}
        publishDate={comic.publishDate}
        creators={comic.creators}
      />
      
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
