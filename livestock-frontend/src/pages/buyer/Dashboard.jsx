import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listingService, favoriteService } from '../../services/listingService';
import { useAuth } from '../../contexts/AuthContext';
import ListingCard from '../../components/common/ListingCard';
import { FaHeart, FaList, FaUser, FaShoppingBag } from 'react-icons/fa';

const BuyerDashboard = () => {
  const { user } = useAuth();
  const [recentListings, setRecentListings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [listingsRes, favoritesRes] = await Promise.all([
        listingService.getAll({ page: 1, per_page: 6 }),
        favoriteService.getFavorites({ page: 1, per_page: 4 })
      ]);
      setRecentListings(listingsRes.data.listings);
      setFavorites(favoritesRes.data.favorites || []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { label: 'Total Listings Viewed', value: '24', icon: FaList, color: 'bg-blue-500' },
    { label: 'Favorites Saved', value: favorites.length, icon: FaHeart, color: 'bg-red-500' },
    { label: 'Messages Sent', value: '8', icon: FaUser, color: 'bg-green-500' },
    { label: 'Interested Items', value: '3', icon: FaShoppingBag, color: 'bg-purple-500' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-black rounded-2xl p-8 mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.full_name || user?.username}!</h1>
        <p className="text-primary-100">Find your next livestock investment</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6">
            <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mb-3`}>
              <stat.icon />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Favorites Preview */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Your Favorites</h2>
          <Link to="/buyer/favorites" className="text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>
        {favorites.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-500">You haven't saved any favorites yet</p>
            <Link to="/listings" className="btn-primary inline-block mt-4">
              Browse Listings
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {favorites.map(fav => (
              <ListingCard key={fav.id} listing={fav.listing} />
            ))}
          </div>
        )}
      </div>

      {/* Recent Listings */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Recent Listings</h2>
          <Link to="/listings" className="text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentListings.slice(0, 3).map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;