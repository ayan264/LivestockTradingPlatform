import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaMapMarkerAlt, FaWeight, FaUser } from 'react-icons/fa';

const ListingCard = ({ listing, onFavoriteToggle, isFavorited }) => {
  if (!listing) return null;

  const primaryImage = listing.images?.find(img => img.is_primary) || listing.images?.[0];

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <Link to={`/listings/${listing.id}`}>
        <div className="relative h-52 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {primaryImage ? (
            <img 
              src={primaryImage.url} 
              alt={listing.title || 'Livestock'}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              🐄
            </div>
          )}
          
          <div className="absolute top-3 right-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                if (onFavoriteToggle) onFavoriteToggle(listing.id);
              }}
              className="bg-white/90 backdrop-blur-sm rounded-full p-2.5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <FaHeart className={isFavorited ? 'text-red-500' : 'text-gray-400'} size={18} />
            </button>
          </div>
          
          <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium">
            {listing.livestock_type || 'Livestock'}
          </div>
          
          {listing.status && (
            <div className={`absolute bottom-3 right-3 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
              listing.status === 'available' ? 'bg-green-500/80 text-white' :
              listing.status === 'sold' ? 'bg-red-500/80 text-white' :
              'bg-yellow-500/80 text-white'
            }`}>
              {listing.status}
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-5">
        <Link to={`/listings/${listing.id}`}>
          <h3 className="font-semibold text-lg mb-1 hover:text-emerald-600 transition-colors line-clamp-1">
            {listing.title || 'Untitled Listing'}
          </h3>
        </Link>
        
        <p className="text-2xl font-bold text-emerald-600 mb-3">
          KES {listing.price ? Number(listing.price).toLocaleString() : '0'}
        </p>
        
        <div className="space-y-1.5 text-sm text-gray-600">
          {listing.location && (
            <div className="flex items-center">
              <FaMapMarkerAlt className="mr-2 text-gray-400" size={14} />
              <span>{listing.location}</span>
            </div>
          )}
          {listing.weight && (
            <div className="flex items-center">
              <FaWeight className="mr-2 text-gray-400" size={14} />
              <span>{listing.weight} kg</span>
            </div>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
          <div className="flex items-center text-sm text-gray-500">
            <FaUser className="mr-1.5 text-gray-400" size={12} />
            <span>{listing.seller?.farm_name || listing.seller?.full_name || 'Seller'}</span>
          </div>
          <span className="text-xs text-gray-400">
            {listing.created_at ? new Date(listing.created_at).toLocaleDateString() : ''}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
