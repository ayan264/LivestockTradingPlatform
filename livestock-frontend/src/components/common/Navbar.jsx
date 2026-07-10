import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaHome, FaList, FaUser, FaSignOutAlt, FaPlus, FaHeart, FaTachometerAlt } from 'react-icons/fa';
import { MdAdminPanelSettings } from 'react-icons/md';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin, isSeller, isBuyer } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (isAdmin) return '/admin/dashboard';
    if (isSeller) return '/seller/dashboard';
    if (isBuyer) return '/buyer/dashboard';
    return '/';
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐄</span>
            <span className="text-xl font-bold text-primary-700">LivestockTrade</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition">
              <FaHome className="inline mr-1" /> Home
            </Link>
            <Link to="/listings" className="text-gray-700 hover:text-primary-600 transition">
              <FaList className="inline mr-1" /> Listings
            </Link>

            {isAuthenticated && (
              <>
                <Link to={getDashboardLink()} className="text-gray-700 hover:text-primary-600 transition">
                  <FaTachometerAlt className="inline mr-1" /> Dashboard
                </Link>
                
                {isBuyer && (
                  <Link to="/buyer/favorites" className="text-gray-700 hover:text-primary-600 transition">
                    <FaHeart className="inline mr-1" /> Favorites
                  </Link>
                )}
                
                {isSeller && (
                  <Link to="/seller/create" className="btn-primary text-sm py-1 px-3">
                    <FaPlus className="inline mr-1" /> Sell Livestock
                  </Link>
                )}
              </>
            )}

            {!isAuthenticated ? (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm py-1 px-4">
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  <FaUser className="inline mr-1" />
                  {user?.full_name || user?.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-700 transition"
                >
                  <FaSignOutAlt />
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <Link to="/" className="block py-2 text-gray-700 hover:text-primary-600">Home</Link>
            <Link to="/listings" className="block py-2 text-gray-700 hover:text-primary-600">Listings</Link>
            
            {isAuthenticated && (
              <>
                <Link to={getDashboardLink()} className="block py-2 text-gray-700 hover:text-primary-600">Dashboard</Link>
                {isBuyer && (
                  <Link to="/buyer/favorites" className="block py-2 text-gray-700 hover:text-primary-600">Favorites</Link>
                )}
                {isSeller && (
                  <Link to="/seller/create" className="block py-2 text-primary-600 font-semibold">Sell Livestock</Link>
                )}
              </>
            )}
            
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="block py-2 text-gray-700 hover:text-primary-600">Login</Link>
                <Link to="/register" className="block py-2 text-primary-600 font-semibold">Register</Link>
              </>
            ) : (
              <button onClick={handleLogout} className="block py-2 text-red-600">
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;