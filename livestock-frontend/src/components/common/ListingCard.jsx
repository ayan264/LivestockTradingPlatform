import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaMapMarkerAlt, FaWeight } from 'react-icons/fa';

const ListingCard = ({ listing, onFavoriteToggle, isFavorited }) => {
  // Guard against undefined listing
  if (!listing) {
    return null;
  }

  const primaryImage = listing.images?.find(img => img.is_primary) || listing.images?.[0];

  return (
    <div className="card group">
      <Link to={`/listings/${listing.id}`}>
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          {primaryImage ? (
            <img 
              src={primaryImage.url} 
              alt={listing.title || 'Livestock'}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-300">
              <span className="text-4xl">🐄</span>
            </div>
          )}
          <div className="absolute top-2 right-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                if (onFavoriteToggle) {
                  onFavoriteToggle(listing.id);
                }
              }}
              className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition"
            >
              <FaHeart className={isFavorited ? 'text-red-500' : 'text-gray-400'} />
            </button>
          </div>
          <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
            {listing.livestock_type || 'Livestock'}
          </div>
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/listings/${listing.id}`}>
          <h3 className="font-semibold text-lg mb-1 hover:text-primary-600 transition line-clamp-1">
            {listing.title || 'Untitled Listing'}
          </h3>
        </Link>
        
        <p className="text-2xl font-bold text-primary-600 mb-2">
          ${listing.price ? listing.price.toFixed(2) : '0.00'}
        </p>
        
        {listing.location && (
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <FaMapMarkerAlt className="mr-1" />
            <span>{listing.location}</span>
          </div>
        )}
        
        {listing.weight && (
          <div className="flex items-center text-sm text-gray-600">
            <FaWeight className="mr-1" />
            <span>{listing.weight} kg</span>
          </div>
        )}
        
        <div className="mt-3 flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {listing.seller?.farm_name || listing.seller?.full_name || 'Seller'}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            listing.status === 'available' ? 'bg-green-100 text-green-800' :
            listing.status === 'sold' ? 'bg-red-100 text-red-800' :
            'bg-yellow-100 text-yellow-800'
          }`}>
            {listing.status || 'available'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;