import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listingService } from '../services/listingService';
import ListingCard from '../components/common/ListingCard';
import { FaArrowRight, FaShieldAlt, FaMobile, FaGlobe, FaSearch, FaUser, FaDollarSign, FaClock } from 'react-icons/fa';

const Home = () => {
  const [recentListings, setRecentListings] = useState([]);
  const [featuredListings, setFeaturedListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await listingService.getAll({ page: 1, per_page: 6 });
        setRecentListings(response.data.listings || []);
        setFeaturedListings(response.data.listings?.slice(0, 3) || []);
      } catch (error) {
        console.error('Failed to fetch listings:', error);
        setRecentListings([]);
        setFeaturedListings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { icon: FaUser, value: '5,000+', label: 'Active Users' },
    { icon: FaDollarSign, value: '$2M+', label: 'Total Sales' },
    { icon: FaClock, value: '24/7', label: 'Support' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-900 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 text-9xl">🐄</div>
          <div className="absolute bottom-10 left-20 text-8xl">🐑</div>
          <div className="absolute top-40 left-60 text-7xl">🐐</div>
          <div className="absolute bottom-40 right-60 text-8xl">🐖</div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-9xl opacity-5">🐓</div>
        </div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Buy & Sell Livestock <br />
                <span className="text-yellow-300">with Confidence</span>
              </h1>
              <p className="text-xl mb-8 text-emerald-100 leading-relaxed">
                Connect with farmers and buyers across the country. List your livestock
                or find the perfect addition to your farm.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/listings" className="bg-white text-emerald-700 px-8 py-3.5 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center">
                  <FaSearch className="mr-2" /> Browse Listings
                </Link>
                <Link to="/register" className="border-2 border-white/80 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white hover:text-emerald-700 transition-all duration-300">
                  Get Started
                </Link>
              </div>
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-6xl mb-3">🐄</div>
                <p className="font-semibold">Cattle</p>
                <p className="text-sm text-emerald-200">Starting from $500</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 transform translate-y-6">
                <div className="text-6xl mb-3">🐑</div>
                <p className="font-semibold">Sheep</p>
                <p className="text-sm text-emerald-200">Starting from $150</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 transform -translate-y-4">
                <div className="text-6xl mb-3">🐐</div>
                <p className="font-semibold">Goats</p>
                <p className="text-sm text-emerald-200">Starting from $200</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-6xl mb-3">🐖</div>
                <p className="font-semibold">Pigs</p>
                <p className="text-sm text-emerald-200">Starting from $300</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="text-4xl text-emerald-600 mx-auto mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose LiveTrade?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We make livestock trading simple, secure, and accessible for everyone
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-md">
                <FaShieldAlt />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Secure Transactions</h3>
              <p className="text-gray-600">Safe and verified transactions between trusted sellers and buyers.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-md">
                <FaMobile />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Easy to Use</h3>
              <p className="text-gray-600">List your livestock in minutes with our simple and intuitive interface.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-md">
                <FaGlobe />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Wide Reach</h3>
              <p className="text-gray-600">Connect with farmers and buyers from all across the country.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Featured Listings</h2>
              <p className="text-gray-600 mt-1">Handpicked quality livestock</p>
            </div>
            <Link to="/listings" className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center group">
              View All <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse bg-gray-200 rounded-2xl h-80"></div>
              ))}
            </div>
          ) : featuredListings.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <p className="text-2xl">No featured listings available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredListings.map(listing => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Listings */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Recent Listings</h2>
              <p className="text-gray-600 mt-1">Discover the latest livestock available</p>
            </div>
            <Link to="/listings" className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center group">
              View All <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="animate-pulse bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="bg-gray-200 h-48"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : recentListings.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg p-12">
              <p className="text-6xl mb-4">📭</p>
              <h3 className="text-2xl font-semibold mb-2 text-gray-800">No listings yet</h3>
              <p className="text-gray-600 mb-4">Be the first to list your livestock!</p>
              <Link to="/seller/create" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-xl inline-block transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Trading?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers and buyers already using LiveTrade
          </p>
          <Link to="/register" className="bg-white text-emerald-700 px-10 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 inline-block">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
