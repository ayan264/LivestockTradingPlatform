import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listingService } from '../../services/listingService';
import Pagination from '../../components/common/Pagination';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AdminListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
  });

  useEffect(() => {
    fetchListings();
  }, [pagination.currentPage]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const response = await listingService.getAll({
        page: pagination.currentPage,
        per_page: 20,
      });
      setListings(response.data.listings);
      setPagination({
        currentPage: response.data.page,
        totalPages: response.data.pages,
        total: response.data.total,
      });
    } catch (error) {
      console.error('Failed to fetch listings:', error);
      toast.error('Failed to load listings');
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

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, currentPage: page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Manage All Listings</h1>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center space-x-4">
                <div className="w-24 h-24 bg-gray-200 rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <p className="text-gray-600 mb-4">Total listings: {pagination.total}</p>
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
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
                    <td className="px-6 py-4">${listing.price}</td>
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
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                        title="View"
                      >
                        <FaEye />
                      </Link>
                      <Link
                        to={`/seller/edit/${listing.id}`}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-full transition"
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

export default AdminListings;