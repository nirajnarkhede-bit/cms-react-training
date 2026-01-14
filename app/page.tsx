'use client';

import { useState, useEffect } from 'react';
import Photo from './components/Photo/Photo';
import Sidebar from './components/Sidebar/Sidebar';
import { useFetchPhotos, type Product } from './hooks/useFetchPhotos';
import { useFavorites } from './hooks/useFavorites';

const ITEMS_PER_PAGE = 6;

export default function Home() {
  const { photos: allPhotos, loading, error } = useFetchPhotos();
  const { favorites, favoritesCount, removeFavorite, isFavorited, addFavorite, isFavoriteLimitReached } = useFavorites();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [categories, setCategories] = useState<string[]>([]);

  // Extract unique categories from products
  useEffect(() => {
    if (allPhotos.length > 0) {
      const uniqueCategories = Array.from(
        new Set(allPhotos.map((photo) => photo.category))
      ).sort();
      setCategories(uniqueCategories);
    }
  }, [allPhotos]);

  // Filter products by category
  const filteredPhotos = selectedCategory === 'all' 
    ? allPhotos 
    : allPhotos.filter((photo) => photo.category === selectedCategory);

  // Reset pagination when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredPhotos.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedPhotos = filteredPhotos.slice(startIndex, endIndex);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', margin: 0 }}>
            Products Gallery
          </h1>
          <button
            onClick={() => setIsSidebarOpen(true)}
            style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#0066cc',
              backgroundColor: '#e6f2ff',
              padding: '8px 16px',
              borderRadius: '8px',
              border: '2px solid #0066cc',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0066cc';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#e6f2ff';
              e.currentTarget.style.color = '#0066cc';
            }}
          >
            ♥ Favorites: {favoritesCount}/10
          </button>
        </div>

        {/* Filter Section */}
        <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: '#1a1a1a' }}>
            Filter by Category
          </h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleCategoryChange('all')}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: selectedCategory === 'all' ? '#0066cc' : '#e0e0e0',
                color: selectedCategory === 'all' ? 'white' : '#333',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '14px',
                transition: 'all 0.2s',
              }}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: selectedCategory === category ? '#0066cc' : '#e0e0e0',
                  color: selectedCategory === category ? 'white' : '#333',
                  cursor: 'pointer',
                  fontWeight: '500',
                  fontSize: '14px',
                  transition: 'all 0.2s',
                  textTransform: 'capitalize',
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px 20px', fontSize: '18px', color: '#666' }}>
            <p>Loading products...</p>
          </div>
        )}

        {error && (
          <div style={{ textAlign: 'center', padding: '40px 20px', fontSize: '18px', color: '#dc3545', backgroundColor: '#f8d7da', borderRadius: '8px', border: '1px solid #f5c6cb' }}>
            <p>Error: {error}</p>
          </div>
        )}

        {!loading && !error && paginatedPhotos.length > 0 && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginBottom: '30px' }}>
              {paginatedPhotos.map((photo) => (
                <Photo 
                  key={photo.id} 
                  photo={photo}
                  isFavorited={isFavorited}
                  addFavorite={addFavorite}
                  removeFavorite={removeFavorite}
                  isFavoriteLimitReached={isFavoriteLimitReached}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '30px' }}>
              <button
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                style={{
                  padding: '10px 20px',
                  borderRadius: '6px',
                  border: '1px solid #0066cc',
                  backgroundColor: currentPage === 1 ? '#f0f0f0' : '#0066cc',
                  color: currentPage === 1 ? '#999' : 'white',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  fontSize: '14px',
                }}
              >
                Previous
              </button>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#1a1a1a', minWidth: '100px', textAlign: 'center' }}>
                Page {currentPage} of {totalPages}
              </div>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                style={{
                  padding: '10px 20px',
                  borderRadius: '6px',
                  border: '1px solid #0066cc',
                  backgroundColor: currentPage === totalPages ? '#f0f0f0' : '#0066cc',
                  color: currentPage === totalPages ? '#999' : 'white',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  fontSize: '14px',
                }}
              >
                Next
              </button>
            </div>
          </>
        )}

        {!loading && !error && filteredPhotos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', fontSize: '18px', color: '#666' }}>
            <p>No products found in this category</p>
          </div>
        )}
      </div>

      {/* Favorites Sidebar */}
      <Sidebar
        favorites={favorites}
        onRemoveFavorite={removeFavorite}
        onClose={() => setIsSidebarOpen(false)}
        isOpen={isSidebarOpen}
      />
    </div>
  );
}
