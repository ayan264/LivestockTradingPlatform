import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  FaHome, FaList, FaUser, FaSignOutAlt, FaPlus, FaHeart, 
  FaTachometerAlt, FaBars, FaTimes, FaInfoCircle, FaStore, 
  FaShoppingCart, FaUsers, FaCog
} from 'react-icons/fa';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin, isSeller, isBuyer } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (isAdmin) return '/admin/dashboard';
    if (isSeller) return '/seller/dashboard';
    if (isBuyer) return '/buyer/dashboard';
    return '/';
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group" onClick={() => setIsMenuOpen(false)}>
            <span className="text-3xl transform group-hover:rotate-12 transition-transform duration-300">🐄</span>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-800 bg-clip-text text-transparent">
              LiveTrade
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Public Links */}
            <Link to="/" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
              <FaHome className="mr-1" /> Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
              <FaInfoCircle className="mr-1" /> About
            </Link>
            <Link to="/listings" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
              <FaList className="mr-1" /> Listings
            </Link>

            {/* Authenticated Links */}
            {isAuthenticated && (
              <>
                {/* Dashboard - Shows for all roles */}
                <Link to={getDashboardLink()} className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
                  <FaTachometerAlt className="mr-1" /> Dashboard
                </Link>

                {/* Buyer Specific Links */}
                {isBuyer && (
                  <Link to="/buyer/favorites" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
                    <FaHeart className="mr-1" /> Favorites
                  </Link>
                )}

                {/* Seller Specific Links */}
                {isSeller && (
                  <>
                    <Link to="/seller/listings" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
                      <FaStore className="mr-1" /> My Listings
                    </Link>
                    <Link to="/seller/create" className="bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-semibold py-1.5 px-4 rounded-xl transition-all duration-300 text-sm flex items-center">
                      <FaPlus className="mr-1" /> Sell
                    </Link>
                  </>
                )}

                {/* Admin Specific Links */}
                {isAdmin && (
                  <>
                    <Link to="/admin/users" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
                      <FaUsers className="mr-1" /> Users
                    </Link>
                    <Link to="/admin/listings" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 flex items-center">
                      <FaList className="mr-1" /> All Listings
                    </Link>
                  </>
                )}
              </>
            )}

            {/* Auth Buttons */}
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">
                  Login
                </Link>
                <Link to="/register" className="bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-semibold py-1.5 px-4 rounded-xl transition-all duration-300 text-sm">
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                {/* User Profile */}
                <div className="flex items-center space-x-2 bg-emerald-50 px-3 py-1.5 rounded-full">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-semibold text-sm">
                    {(user?.full_name || user?.username || 'U')[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {user?.full_name || user?.username}
                  </span>
                  <span className="text-xs text-gray-400 capitalize">
                    ({user?.role})
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-red-500 hover:text-red-700 transition-colors duration-200 p-2 hover:bg-red-50 rounded-full"
                >
                  <FaSignOutAlt />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-2">
            {/* Public Links */}
            <Link to="/" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
              <FaHome className="inline mr-2" /> Home
            </Link>
            <Link to="/about" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
              <FaInfoCircle className="inline mr-2" /> About
            </Link>
            <Link to="/listings" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
              <FaList className="inline mr-2" /> Listings
            </Link>
            
            {/* Authenticated Links */}
            {isAuthenticated && (
              <>
                <Link to={getDashboardLink()} className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                  <FaTachometerAlt className="inline mr-2" /> Dashboard
                </Link>

                {/* Buyer Links */}
                {isBuyer && (
                  <Link to="/buyer/favorites" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                    <FaHeart className="inline mr-2" /> Favorites
                  </Link>
                )}

                {/* Seller Links */}
                {isSeller && (
                  <>
                    <Link to="/seller/listings" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                      <FaStore className="inline mr-2" /> My Listings
                    </Link>
                    <Link to="/seller/create" className="block py-2 px-4 text-emerald-600 font-semibold hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                      <FaPlus className="inline mr-2" /> Sell Livestock
                    </Link>
                  </>
                )}

                {/* Admin Links */}
                {isAdmin && (
                  <>
                    <Link to="/admin/users" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                      <FaUsers className="inline mr-2" /> Users
                    </Link>
                    <Link to="/admin/listings" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                      <FaList className="inline mr-2" /> All Listings
                    </Link>
                  </>
                )}
              </>
            )}
            
            {/* Auth Buttons */}
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="block py-2 px-4 text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className="block py-2 px-4 bg-gradient-to-r from-emerald-600 to-green-700 text-white text-center rounded-xl transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Register
                </Link>
              </>
            ) : (
              <button onClick={handleLogout} className="block w-full text-left py-2 px-4 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <FaSignOutAlt className="inline mr-2" /> Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
