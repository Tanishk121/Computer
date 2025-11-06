import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wider">ABOUT BLUORNG</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Premium streetwear brand in India offering unisex clothing with a focus on quality, comfort, and trendsetting designs.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wider">SHOP</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/new-in" className="hover:text-black transition-colors">New In</Link></li>
              <li><Link to="/category/t-shirts" className="hover:text-black transition-colors">T-Shirts</Link></li>
              <li><Link to="/category/hoodies" className="hover:text-black transition-colors">Hoodies</Link></li>
              <li><Link to="/category/sweatshirts" className="hover:text-black transition-colors">Sweatshirts</Link></li>
              <li><Link to="/category/jackets" className="hover:text-black transition-colors">Jackets</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wider">HELP</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/contact" className="hover:text-black transition-colors">Contact Us</Link></li>
              <li><Link to="/shipping" className="hover:text-black transition-colors">Shipping Policy</Link></li>
              <li><Link to="/returns" className="hover:text-black transition-colors">Returns & Exchange</Link></li>
              <li><Link to="/faq" className="hover:text-black transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wider">NEWSLETTER</h3>
            <p className="text-sm text-gray-600 mb-4">Subscribe to get updates on new drops and exclusive offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
              />
              <button className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600">
            © 2025 BLUORNG. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
