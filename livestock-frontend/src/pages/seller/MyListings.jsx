import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listingService } from '../../services/listingService';
import Pagination from '../../components/common/Pagination';
import { FaEdit, FaTrash, FaPlus, FaEye } from 'react-icons/fa';
import toast from 'react-hot-toast';

const MyListings = () => {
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
      const response = await listingService.getMyListings({
        page: pagination.currentPage,
        per_page: 12,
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Listings</h1>
        <Link to="/seller/create" className="btn-primary flex items-center">
          <FaPlus className="mr-2" /> Create New
        </Link>
      </div>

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
      ) : listings.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-md">
          <p className="text-4xl mb-4">📝</p>
          <h3 className="text-xl font-semibold mb-2">No listings yet</h3>
          <p className="text-gray-600 mb-4">Start selling your livestock today</p>
          <Link to="/seller/create" className="btn-primary inline-block">
            Create Your First Listing
          </Link>
        </div>
      ) : (
        <>
          <p className="text-gray-600 mb-4">You have {pagination.total} listings</p>
          <div className="space-y-4">
            {listings.map(listing => (
              <div key={listing.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
                    {listing.images && listing.images.length > 0 ? (
                      <img
                        src={listing.images[0].url}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">
                        🐄
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{listing.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span>${listing.price}</span>
                      <span>•</span>
                      <span className="capitalize">{listing.livestock_type}</span>
                      {listing.breed && (
                        <>
                          <span>•</span>
                          <span>{listing.breed}</span>
                        </>
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        listing.status === 'available' ? 'bg-green-100 text-green-800' :
                        listing.status === 'sold' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {listing.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Link
                      to={`/listings/${listing.id}`}
                      className="p-2 text-blue-600 hover:text-blue-800 transition"
                      title="View"
                    >
                      <FaEye />
                    </Link>
                    <Link
                      to={`/seller/edit/${listing.id}`}
                      className="p-2 text-green-600 hover:text-green-800 transition"
                      title="Edit"
                    >
                      <FaEdit />
                    </Link>
                    <button
                      onClick={() => handleDelete(listing.id)}
                      className="p-2 text-red-600 hover:text-red-800 transition"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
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

export default MyListings;