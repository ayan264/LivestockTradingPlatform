import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐄</span>
            <span className="text-xl font-bold text-emerald-700">LiveTrade</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-emerald-600">Home</Link>
            <Link to="/listings" className="text-gray-700 hover:text-emerald-600">Listings</Link>

            {!isAuthenticated ? (
              <>
                <Link to="/login" className="text-gray-700 hover:text-emerald-600">Login</Link>
                <Link to="/register" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg">Register</Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">{user?.full_name || user?.username}</span>
                <button onClick={handleLogout} className="text-red-600 hover:text-red-800">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
