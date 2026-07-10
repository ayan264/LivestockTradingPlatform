import React, { useState, useEffect } from 'react';
import { favoriteService } from '../../services/listingService';
import ListingCard from '../../components/common/ListingCard';
import Pagination from '../../components/common/Pagination';
import { FaHeart } from 'react-icons/fa';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
  });

  useEffect(() => {
    fetchFavorites();
  }, [pagination.currentPage]);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const response = await favoriteService.getFavorites({
        page: pagination.currentPage,
        per_page: 12,
      });
      setFavorites(response.data.favorites || []);
      setPagination({
        currentPage: response.data.page || 1,
        totalPages: response.data.pages || 1,
        total: response.data.total || 0,
      });
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, currentPage: page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFavoriteToggle = async (listingId) => {
    try {
      await favoriteService.toggle(listingId);
      // Refetch favorites after toggling
      fetchFavorites();
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <FaHeart className="text-3xl text-red-500 mr-3" />
        <h1 className="text-3xl font-bold">My Favorites</h1>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 h-48 rounded-t-xl"></div>
              <div className="bg-white p-4 rounded-b-xl">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-md">
          <p className="text-6xl mb-4">💔</p>
          <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
          <p className="text-gray-600 mb-4">Start saving listings you're interested in</p>
          <a href="/listings" className="btn-primary inline-block">
            Browse Listings
          </a>
        </div>
      ) : (
        <>
          <p className="text-gray-600 mb-4">You have {pagination.total} favorite listings</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map(fav => (
              <ListingCard
                key={fav.id}
                listing={fav.listing || fav}
                isFavorited={true}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
          </div>
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default Favorites;