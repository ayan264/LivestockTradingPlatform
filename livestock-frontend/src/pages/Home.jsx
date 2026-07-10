import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listingService } from '../services/listingService';
import ListingCard from '../components/common/ListingCard';
import { FaArrowRight } from 'react-icons/fa';

const Home = () => {
  const [recentListings, setRecentListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentListings = async () => {
      try {
        const response = await listingService.getAll({ page: 1, per_page: 6 });
        setRecentListings(response.data.listings || []);
      } catch (error) {
        console.error('Failed to fetch listings:', error);
        setRecentListings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRecentListings();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-400 to-green-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Buy & Sell Livestock with Confidence
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Connect with farmers and buyers across the country. List your livestock
              or find the perfect addition to your farm.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/listings" className="bg-black text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Browse Listings
              </Link>
              <Link to="/register" className="border-2 border-black px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition">
                Get Started
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 text-8xl hidden lg:block">
          🐄🐑🐐🐖🐓
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-500">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose LivestockTrade?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Secure Transactions</h3>
              <p className="text-gray-600">Safe and verified transactions between trusted sellers and buyers.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
              <p className="text-gray-600">List your livestock in minutes with our simple and intuitive interface.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">Wide Reach</h3>
              <p className="text-gray-600">Connect with farmers and buyers from all across the country.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Listings */}
      <section className="py-16 bg-gray-400">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Recent Listings</h2>
            <Link to="/listings" className="text-primary-600 hover:text-primary-700 font-semibold flex items-center">
              View All <FaArrowRight className="ml-2" />
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-t-xl"></div>
                  <div className="bg-white p-4 rounded-b-xl">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : recentListings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-4xl mb-4">📭</p>
              <h3 className="text-xl font-semibold mb-2">No listings yet</h3>
              <p className="text-gray-600">Be the first to list your livestock!</p>
              <Link to="/seller/create" className="btn-primary inline-block mt-4">
                Create Listing
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentListings.map(listing => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;