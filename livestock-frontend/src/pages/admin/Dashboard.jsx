import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listingService, userService } from '../../services/listingService';
import { FaUsers, FaList, FaShoppingCart, FaChartLine } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    listings: 0,
    activeListings: 0,
    soldListings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [usersRes, listingsRes] = await Promise.all([
        userService.getAll({ page: 1, per_page: 1 }),
        listingService.getAll({ page: 1, per_page: 100 }),
      ]);
      
      const listings = listingsRes.data.listings || [];
      setStats({
        users: usersRes.data.total || 0,
        listings: listingsRes.data.total || 0,
        activeListings: listings.filter(l => l.status === 'available').length,
        soldListings: listings.filter(l => l.status === 'sold').length,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Users', value: stats.users, icon: FaUsers, color: 'bg-blue-500', link: '/admin/users' },
    { label: 'Total Listings', value: stats.listings, icon: FaList, color: 'bg-green-500', link: '/admin/listings' },
    { label: 'Active Listings', value: stats.activeListings, icon: FaShoppingCart, color: 'bg-yellow-500', link: '/admin/listings' },
    { label: 'Sold Listings', value: stats.soldListings, icon: FaChartLine, color: 'bg-purple-500', link: '/admin/listings' },
  ];

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="animate-pulse">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="h-12 w-12 bg-gray-200 rounded-full mb-3"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <Link key={index} to={stat.link} className="block">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mb-3`}>
                <stat.icon />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <Link to="/admin/users" className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              Manage Users
            </Link>
            <Link to="/admin/listings" className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              Manage All Listings
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Platform Overview</h2>
          <div className="space-y-2">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Total Users</span>
              <span className="font-semibold">{stats.users}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Total Listings</span>
              <span className="font-semibold">{stats.listings}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Active Listings</span>
              <span className="font-semibold">{stats.activeListings}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Sold Listings</span>
              <span className="font-semibold">{stats.soldListings}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;