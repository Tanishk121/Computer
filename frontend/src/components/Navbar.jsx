import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = ({ cartCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false); // Close menu on navigation
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-black text-white text-center py-2 text-xs tracking-wider">
        EXTENSION OF YOUR EXPRESSION
      </div>

      {/* Main Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0" onClick={() => setIsMenuOpen(false)}>
              <h1 className="text-2xl font-bold tracking-tight">BLUORNG</h1>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/new-in" className="text-sm font-medium hover:text-gray-600 transition-colors">
                NEW IN
              </Link>
              <div className="relative group">
                <button className="text-sm font-medium hover:text-gray-600 transition-colors">
                  APPAREL
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link to="/category/t-shirts" className="block px-4 py-2 text-sm hover:bg-gray-50">T-Shirts</Link>
                  <Link to="/category/hoodies" className="block px-4 py-2 text-sm hover:bg-gray-50">Hoodies</Link>
                  <Link to="/category/sweatshirts" className="block px-4 py-2 text-sm hover:bg-gray-50">Sweatshirts</Link>
                  <Link to="/category/jackets" className="block px-4 py-2 text-sm hover:bg-gray-50">Jackets</Link>
                  <Link to="/category/polos" className="block px-4 py-2 text-sm hover:bg-gray-50">Polos</Link>
                  <Link to="/category/bottoms" className="block px-4 py-2 text-sm hover:bg-gray-50">Bottoms</Link>
                </div>
              </div>
              <Link to="/stores" className="text-sm font-medium hover:text-gray-600 transition-colors">
                STORES
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hidden md:block text-sm font-medium hover:text-gray-600 transition-colors"
              >
                SEARCH
              </button>
              <button 
                onClick={() => navigate('/login')}
                className="hidden md:flex items-center space-x-1 text-sm font-medium hover:text-gray-600 transition-colors"
              >
                <span>LOGIN</span>
              </button>
              <button 
                onClick={() => navigate('/cart')}
                className="relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="border-t border-gray-200 py-4 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-none focus:outline-none focus:border-black"
                />
                <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => handleNavigation('/new-in')} className="block text-sm font-medium py-2 w-full text-left">NEW IN</button>
              <button onClick={() => handleNavigation('/category/t-shirts')} className="block text-sm py-2 w-full text-left">T-Shirts</button>
              <button onClick={() => handleNavigation('/category/hoodies')} className="block text-sm py-2 w-full text-left">Hoodies</button>
              <button onClick={() => handleNavigation('/category/sweatshirts')} className="block text-sm py-2 w-full text-left">Sweatshirts</button>
              <button onClick={() => handleNavigation('/category/jackets')} className="block text-sm py-2 w-full text-left">Jackets</button>
              <button onClick={() => handleNavigation('/stores')} className="block text-sm font-medium py-2 w-full text-left">STORES</button>
              <button onClick={() => handleNavigation('/login')} className="block text-sm font-medium py-2 w-full text-left">LOGIN</button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
