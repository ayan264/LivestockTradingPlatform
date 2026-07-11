import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-sm">© {new Date().getFullYear()} LiveTrade. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
