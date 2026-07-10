import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listingService } from '../../services/listingService';
import { useAuth } from '../../contexts/AuthContext';
import { FaPlus, FaList, FaChartLine, FaDollarSign, FaUsers } from 'react-icons/fa';

const SellerDashboard = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    sold: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyListings();
  }, []);

  const fetchMyListings = async () => {
    try {
      const response = await listingService.getMyListings({ page: 1, per_page: 100 });
      const data = response.data.listings || [];
      setListings(data);
      
      // Calculate stats
      const stats = {
        total: data.length,
        available: data.filter(l => l.status === 'available').length,
        sold: data.filter(l => l.status === 'sold').length,
        pending: data.filter(l => l.status === 'pending').length,
      };
      setStats(stats);
    } catch (error) {
      console.error('Failed to fetch listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Listings', value: stats.total, icon: FaList, color: 'bg-blue-500' },
    { label: 'Available', value: stats.available, icon: FaChartLine, color: 'bg-green-500' },
    { label: 'Sold', value: stats.sold, icon: FaDollarSign, color: 'bg-purple-500' },
    { label: 'Pending', value: stats.pending, icon: FaUsers, color: 'bg-yellow-500' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-2xl p-8 mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.full_name || user?.username}!</h1>
        <p className="text-green-100">Manage your livestock listings and track your sales</p>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <Link to="/seller/create" className="btn-primary inline-flex items-center px-6 py-3 text-lg">
          <FaPlus className="mr-2" /> Create New Listing
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6">
            <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mb-3`}>
              <stat.icon />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Listings */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Your Recent Listings</h2>
          <Link to="/seller/listings" className="text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-500">You haven't created any listings yet</p>
            <Link to="/seller/create" className="btn-primary inline-block mt-4">
              Create Your First Listing
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {listings.slice(0, 5).map(listing => (
                  <tr key={listing.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{listing.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">${listing.price}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        listing.status === 'available' ? 'bg-green-100 text-green-800' :
                        listing.status === 'sold' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {listing.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <Link to={`/seller/edit/${listing.id}`} className="text-blue-600 hover:text-blue-800">
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;