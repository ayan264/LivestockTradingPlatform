import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { listingService, favoriteService } from '../services/listingService';
import { useAuth } from '../contexts/AuthContext';
import { FaHeart, FaMapMarkerAlt, FaWeight, FaPhone, FaEnvelope, FaArrowLeft, FaShare } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isBuyer } = useAuth();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const response = await listingService.getById(id);
      setListing(response.data);
      if (response.data.images && response.data.images.length > 0) {
        setMainImage(response.data.images.find(img => img.is_primary)?.url || response.data.images[0].url);
      }
      
      // Check if favorited
      if (isAuthenticated && isBuyer) {
        // You would need an endpoint to check if a listing is favorited
        // For now, we'll just set it to false
        setIsFavorited(false);
      }
    } catch (error) {
      console.error('Failed to fetch listing:', error);
      toast.error('Failed to load listing');
      navigate('/listings');
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add favorites');
      navigate('/login');
      return;
    }
    
    try {
      const response = await favoriteService.toggle(id);
      setIsFavorited(response.data.favorited);
      toast.success(response.data.favorited ? 'Added to favorites' : 'Removed from favorites');
    } catch (error) {
      toast.error('Failed to update favorite');
    }
  };

  const handleContactSeller = () => {
    if (!isAuthenticated) {
      toast.error('Please login to contact seller');
      navigate('/login');
      return;
    }
    // You can implement contact functionality here
    toast.success('Contact information is available below');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="bg-gray-200 h-96 rounded-xl mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-2xl text-gray-600">Listing not found</p>
        <Link to="/listings" className="btn-primary inline-block mt-4">Browse Listings</Link>
      </div>
    );
  }

  const galleryImages = listing.images?.map(img => ({
    original: img.url,
    thumbnail: img.url,
  })) || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-primary-600 mb-4"
      >
        <FaArrowLeft className="mr-2" /> Back
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Image Gallery */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="relative h-96">
              {mainImage ? (
                <img
                  src={mainImage}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                  <span className="text-6xl">🐄</span>
                </div>
              )}
              <button
                onClick={handleFavoriteToggle}
                className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-md hover:shadow-lg transition"
              >
                <FaHeart className={`text-2xl ${isFavorited ? 'text-red-500' : 'text-gray-400'}`} />
              </button>
            </div>
            
            {/* Thumbnail gallery */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2 p-4 overflow-x-auto">
                {galleryImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setMainImage(img.original)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      mainImage === img.original ? 'border-primary-600' : 'border-transparent'
                    }`}
                  >
                    <img src={img.thumbnail} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Listing Details */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-2xl font-bold">{listing.title}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                listing.status === 'available' ? 'bg-green-100 text-green-800' :
                listing.status === 'sold' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {listing.status}
              </span>
            </div>

            <p className="text-3xl font-bold text-primary-600 mb-4">
              ${listing.price.toFixed(2)}
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-600">
                <span className="w-24 font-medium">Type:</span>
                <span className="capitalize">{listing.livestock_type}</span>
              </div>
              {listing.breed && (
                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium">Breed:</span>
                  <span>{listing.breed}</span>
                </div>
              )}
              {listing.age && (
                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium">Age:</span>
                  <span>{listing.age} months</span>
                </div>
              )}
              {listing.weight && (
                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium">Weight:</span>
                  <span>{listing.weight} kg</span>
                </div>
              )}
              {listing.quantity && listing.quantity > 1 && (
                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium">Quantity:</span>
                  <span>{listing.quantity}</span>
                </div>
              )}
              {listing.location && (
                <div className="flex items-center text-gray-600">
                  <FaMapMarkerAlt className="mr-2 text-gray-400" />
                  <span>{listing.location}</span>
                </div>
              )}
            </div>

            {listing.description && (
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-600">{listing.description}</p>
              </div>
            )}

            {/* Seller Info */}
            <div className="border-t pt-4 mb-6">
              <h3 className="font-semibold mb-3">Seller Information</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium">{listing.seller?.full_name || listing.seller?.username}</p>
                {listing.seller?.farm_name && (
                  <p className="text-sm text-gray-600">{listing.seller.farm_name}</p>
                )}
                {listing.seller?.location && (
                  <p className="text-sm text-gray-600">{listing.seller.location}</p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {listing.status === 'available' && (
                <button
                  onClick={handleContactSeller}
                  className="w-full btn-primary py-3 flex items-center justify-center"
                >
                  <FaPhone className="mr-2" /> Contact Seller
                </button>
              )}
              {listing.seller?.phone && (
                <button
                  onClick={() => window.location.href = `tel:${listing.seller.phone}`}
                  className="w-full btn-outline py-2 flex items-center justify-center"
                >
                  <FaPhone className="mr-2" /> Call {listing.seller.phone}
                </button>
              )}
              {listing.seller?.email && (
                <button
                  onClick={() => window.location.href = `mailto:${listing.seller.email}`}
                  className="w-full btn-outline py-2 flex items-center justify-center"
                >
                  <FaEnvelope className="mr-2" /> Email Seller
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;