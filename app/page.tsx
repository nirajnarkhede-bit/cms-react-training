'use client';

import Photo from './components/Photo/Photo';
import { useFetchPhotos, type Product } from './hooks/useFetchPhotos';

export default function Home() {
  const { photos, loading, error }: { photos: Product[]; loading: boolean; error: string | null } = useFetchPhotos();

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', color: '#1a1a1a' }}>
          Photos Gallery
        </h1>
        
        {loading && (
          <div style={{ textAlign: 'center', padding: '40px 20px', fontSize: '18px', color: '#666' }}>
            <p>Loading photos...</p>
          </div>
        )}
        
        {error && (
          <div style={{ textAlign: 'center', padding: '40px 20px', fontSize: '18px', color: '#dc3545', backgroundColor: '#f8d7da', borderRadius: '8px', border: '1px solid #f5c6cb' }}>
            <p>Error: {error}</p>
          </div>
        )}
        
        {!loading && !error && photos.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {photos.map((photo) => (
              <Photo key={photo.id} photo={photo} />
            ))}
          </div>
        )}
        
        {!loading && !error && photos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', fontSize: '18px', color: '#666' }}>
            <p>No photos found</p>
          </div>
        )}
      </div>
    </div>
  );
}
