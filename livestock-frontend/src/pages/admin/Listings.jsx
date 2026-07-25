import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';  // Fixed path
import { listingService } from '../../services/listingService';  // Fixed path
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AdminListings = () => {
  const { isAdmin } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin) {
      fetchListings();
    }
  }, [isAdmin]);

  const fetchListings = async () => {
    try {
      const response = await listingService.getAll({ page: 1, per_page: 100 });
      setListings(response.data.listings || []);
    } catch (error) {
      console.error('Failed to fetch listings:', error);
      toast.error('Failed to load listings');
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await listingService.delete(id);
      toast.success('Listing deleted successfully');
      fetchListings();
    } catch (error) {
      console.error('Failed to delete listing:', error);
      toast.error('Failed to delete listing');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6 h-20"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Manage All Listings</h1>

      {listings.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-lg p-12">
          <p className="text-4xl mb-4">📋</p>
          <h3 className="text-2xl font-semibold mb-2">No listings found</h3>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Listing</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Seller</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {listings.map(listing => (
                <tr key={listing.id}>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{listing.title}</div>
                    <div className="text-sm text-gray-500 capitalize">{listing.livestock_type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{listing.seller?.full_name || listing.seller?.username}</div>
                  </td>
                  <td className="px-6 py-4">KES {listing.price?.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      listing.status === 'available' ? 'bg-green-100 text-green-800' :
                      listing.status === 'sold' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {listing.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 space-x-2">
                    <Link
                      to={`/listings/${listing.id}`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition inline-block"
                      title="View"
                    >
                      <FaEye />
                    </Link>
                    <Link
                      to={`/seller/edit/${listing.id}`}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-full transition inline-block"
                      title="Edit"
                    >
                      <FaEdit />
                    </Link>
                    <button
                      onClick={() => handleDelete(listing.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminListings;