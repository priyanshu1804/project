import React, { useState } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X, MapPin, Phone, Mail } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'Living Room',
    'Bedroom',
    'Dining Room',
    'Kitchen',
    'Bath',
    'Kids',
    'Decor',
    'Storage',
    'Outdoor',
    'Mattresses'
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-100 text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>Store Locator</span>
            </div>
            <div className="flex items-center space-x-1">
              <Phone className="h-3 w-3" />
              <span>1800-103-4663</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="h-3 w-3" />
              <span>customercare@homecentre.in</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span>Track Your Order</span>
            <span>Help & Support</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=120&h=40&fit=crop" 
                alt="Home Centre" 
                className="h-10 w-auto"
              />
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-6">
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600">
                <User className="h-6 w-6" />
                <span className="text-xs mt-1">Account</span>
              </button>
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600">
                <Heart className="h-6 w-6" />
                <span className="text-xs mt-1">Wishlist</span>
              </button>
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600 relative">
                <ShoppingBag className="h-6 w-6" />
                <span className="text-xs mt-1">Cart</span>
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden ml-4"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center justify-center space-x-8 py-4 border-t">
            {categories.map((category) => (
              <a
                key={category}
                href="#"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors duration-200"
              >
                {category}
              </a>
            ))}
          </nav>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden border-t py-4">
              <div className="flex flex-col space-y-4">
                {categories.map((category) => (
                  <a
                    key={category}
                    href="#"
                    className="text-gray-700 hover:text-red-600 font-medium py-2"
                  >
                    {category}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}