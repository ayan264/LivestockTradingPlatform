import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { listingService } from '../services/listingService';
import ListingCard from '../components/common/ListingCard';
import Pagination from '../components/common/Pagination';
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa';

const Listings = () => {
  const { isSeller, isBuyer } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
  });
  const [filters, setFilters] = useState({
    type: '',
    breed: '',
    minPrice: '',
    maxPrice: '',
    location: '',
  });

  const livestockTypes = ['cattle', 'sheep', 'goat', 'pig', 'poultry', 'horse', 'other'];

  useEffect(() => {
    fetchListings();
  }, [pagination.currentPage]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.currentPage,
        per_page: 12,
        ...filters,
        search: searchTerm,
      };
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (!params[key]) delete params[key];
      });
      
      const response = await listingService.getAll(params);
      setListings(response.data.listings || []);
      setPagination({
        currentPage: response.data.page || 1,
        totalPages: response.data.pages || 1,
        total: response.data.total || 0,
      });
    } catch (error) {
      console.error('Failed to fetch listings:', error);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination(prev => ({ ...prev, currentPage: 1 }));
    fetchListings();
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      breed: '',
      minPrice: '',
      maxPrice: '',
      location: '',
    });
    setSearchTerm('');
    setPagination(prev => ({ ...prev, currentPage: 1 }));
    setTimeout(fetchListings, 100);
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, currentPage: page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilters = searchTerm || filters.type || filters.breed || filters.minPrice || filters.maxPrice || filters.location;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Browse Listings</h1>
          <p className="text-gray-600 mt-1">Find the perfect livestock for your farm</p>
        </div>
        {isSeller ? (
          <Link to="/seller/create" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2">
            <span>➕</span> Sell Livestock
          </Link>
        ) : isBuyer ? (
          <Link to="/listings" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2">
            <span>🛒</span> Buy Livestock
          </Link>
        ) : (
          <Link to="/register" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2">
            <span>🔑</span> Join to Trade
          </Link>
        )}
      </div>

      {/* Rest of your Listings component remains the same */}
      {/* Search and Filter Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-8">
        {/* ... rest of your existing code ... */}
      </div>
    </div>
  );
};

export default Listings;
