import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowUp, FaHeart,
  FaHome, FaInfoCircle, FaList, FaUser, FaSignInAlt, FaUserPlus
} from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

const Footer = () => {
  const { isAuthenticated, isAdmin, isSeller, isBuyer } = useAuth();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const getDashboardLink = () => {
    if (isAdmin) return '/admin/dashboard';
    if (isSeller) return '/seller/dashboard';
    if (isBuyer) return '/buyer/dashboard';
    return '/';
  };

  return (
    <footer className="bg-gray-900 text-gray-300 w-full">
      {/* Main Footer - Full Width */}
      <div className="w-full px-4 md:px-8 lg:px-16 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl">🐄</span>
                <span className="text-2xl font-bold text-white">LiveTrade</span>
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                The leading platform for buying and selling livestock online.
                Connect with farmers and buyers across the country.
              </p>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 transform hover:scale-110 inline-block"
                  aria-label="Facebook"
                >
                  <FaFacebook size={20} />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 transform hover:scale-110 inline-block"
                  aria-label="Twitter"
                >
                  <FaTwitter size={20} />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 transform hover:scale-110 inline-block"
                  aria-label="Instagram"
                >
                  <FaInstagram size={20} />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 transform hover:scale-110 inline-block"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 transform hover:scale-110 inline-block"
                  aria-label="YouTube"
                >
                  <FaYoutube size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="hover:text-emerald-400 transition-colors duration-300 flex items-center">
                    <FaHome className="mr-2 text-emerald-400" size={14} />
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-emerald-400 transition-colors duration-300 flex items-center">
                    <FaInfoCircle className="mr-2 text-emerald-400" size={14} />
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/listings" className="hover:text-emerald-400 transition-colors duration-300 flex items-center">
                    <FaList className="mr-2 text-emerald-400" size={14} />
                    Browse Listings
                  </Link>
                </li>
                {isAuthenticated && (
                  <li>
                    <Link to={getDashboardLink()} className="hover:text-emerald-400 transition-colors duration-300 flex items-center">
                      <FaUser className="mr-2 text-emerald-400" size={14} />
                      Dashboard
                    </Link>
                  </li>
                )}
                {isSeller && (
                  <li>
                    <Link to="/seller/create" className="hover:text-emerald-400 transition-colors duration-300 flex items-center">
                      <FaHeart className="mr-2 text-emerald-400" size={14} />
                      Sell Livestock
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Support</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-emerald-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">
                    123 Farm Road,<br />
                    Nairobi, Kenya
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaPhone className="text-emerald-400 flex-shrink-0" />
                  <a href="tel:+254700000000" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                    +254 700 000 000
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <FaEnvelope className="text-emerald-400 flex-shrink-0" />
                  <a href="mailto:info@livetrade.com" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                    info@livetrade.com
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <FaHeart className="text-emerald-400 flex-shrink-0" />
                  <span className="text-gray-400">Available 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Full Width */}
      <div className="w-full border-t border-gray-800">
        <div className="w-full px-4 md:px-8 lg:px-16 py-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © {currentYear} LiveTrade. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                Terms of Service
              </Link>
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center">
                    <FaSignInAlt className="mr-1" size={12} />
                    Login
                  </Link>
                  <Link to="/register" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center">
                    <FaUserPlus className="mr-1" size={12} />
                    Register
                  </Link>
                </>
              ) : (
                <span className="text-sm text-emerald-400">
                  Welcome, {isAuthenticated && 'Farmer!'}
                </span>
              )}
              <button
                onClick={scrollToTop}
                className="bg-gray-800 hover:bg-emerald-600 text-gray-400 hover:text-white p-2 rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                aria-label="Scroll to top"
                title="Back to top"
              >
                <FaArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
