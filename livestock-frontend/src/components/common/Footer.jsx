import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowUp
} from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-green-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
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
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/listings" className="hover:text-emerald-400 transition-colors duration-300">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link to="/seller/create" className="hover:text-emerald-400 transition-colors duration-300">
                  Sell Livestock
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-emerald-400 transition-colors duration-300">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition-colors duration-300">
                  Login
                </Link>
              </li>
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
                <FaMapMarkerAlt className="text-emerald-400 mt-1" />
                <span className="text-gray-400">
                  123 Farm Road,<br />
                  Nairobi, Kenya
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-emerald-400" />
                <a href="tel:+254700000000" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                  +254 700 000 000
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-emerald-400" />
                <a href="mailto:info@livetrade.com" className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                  info@livetrade.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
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
              <button
                onClick={scrollToTop}
                className="bg-gray-800 hover:bg-emerald-600 text-gray-400 hover:text-white p-2 rounded-full transition-all duration-300 transform hover:-translate-y-1"
                aria-label="Scroll to top"
              >
                <FaArrowUp />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;