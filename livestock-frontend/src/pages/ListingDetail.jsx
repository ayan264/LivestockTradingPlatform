import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { listingService } from '../services/listingService';
import toast from 'react-hot-toast';

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await listingService.getById(id);
        setListing(response.data);
      } catch (error) {
        console.error('Failed to fetch listing:', error);
        toast.error('Failed to load listing');
        navigate('/listings');
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="bg-gray-200 h-96 rounded-xl mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Listing not found</h1>
        <Link to="/listings" className="inline-block mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-xl transition">
          Back to Listings
        </Link>
      </div>
    );
  }

  const primaryImage = listing.images?.find(img => img.is_primary) || listing.images?.[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-emerald-600 mb-4 transition"
      >
        ← Back
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="h-96">
              {primaryImage ? (
                <img
                  src={primaryImage.url}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200 text-6xl">
                  🐄
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h1 className="text-2xl font-bold mb-2">{listing.title}</h1>
            <p className="text-3xl font-bold text-emerald-600 mb-4">
              ${listing.price?.toFixed(2) || '0.00'}
            </p>

            <div className="space-y-2 mb-4">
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
              {listing.location && (
                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium">Location:</span>
                  <span>{listing.location}</span>
                </div>
              )}
            </div>

            {listing.description && (
              <div className="mb-4">
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-600">{listing.description}</p>
              </div>
            )}

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-2">Seller</h3>
              <p className="text-gray-700">{listing.seller?.full_name || listing.seller?.username}</p>
              {listing.seller?.farm_name && (
                <p className="text-sm text-gray-500">{listing.seller.farm_name}</p>
              )}
            </div>

            <div className="mt-4 space-y-2">
              {listing.seller?.phone && (
                <a
                  href={`tel:${listing.seller.phone}`}
                  className="w-full block text-center border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white font-semibold py-2 rounded-xl transition"
                >
                  📞 Call Seller
                </a>
              )}
              {listing.seller?.email && (
                <a
                  href={`mailto:${listing.seller.email}`}
                  className="w-full block text-center border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white font-semibold py-2 rounded-xl transition"
                >
                  ✉️ Email Seller
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
