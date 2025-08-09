import { FiShoppingCart, FiSearch, FiMenu, FiUser, FiHeart } from "react-icons/fi";
import { useState, useEffect } from "react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm text-center py-2 px-4">
        Free shipping on orders over Ksh 5000 • <span className="font-bold">Shop Now!</span>
      </div>

      <header className={`bg-white sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-transparent bg-clip-text">
            Duka<span className="text-gray-900">+</span>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex space-x-8 text-gray-700 font-medium text-sm">
            <a href="#" className="hover:text-blue-600 transition duration-200 relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-blue-600 transition duration-200 relative group">
              Shop
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-blue-600 transition duration-200 relative group">
              Deals
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-blue-600 transition duration-200 relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Search - Desktop */}
            <div className={`hidden sm:flex items-center bg-gray-100 rounded-full px-4 py-1.5 transition-all duration-300 ${searchExpanded ? 'w-64 shadow-md' : 'w-40 shadow-sm'}`}>
              <FiSearch className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search Duka+"
                className="bg-transparent outline-none text-sm w-full"
                onFocus={() => setSearchExpanded(true)}
                onBlur={() => setSearchExpanded(false)}
              />
            </div>

            {/* Login/Register - Desktop */}
            <div className="hidden md:flex items-center space-x-3">
              <button className="p-2 rounded-full hover:bg-gray-100 transition">
                <FiHeart className="text-xl text-gray-700 hover:text-pink-500" />
              </button>
              <a
                href="/login"
                className="text-sm text-gray-700 hover:text-blue-600 font-medium transition px-3 py-1.5 rounded-full hover:bg-gray-50"
              >
                Login
              </a>
              <a
                href="/register"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm px-4 py-1.5 rounded-full font-medium hover:opacity-90 transition shadow-md hover:shadow-lg"
              >
                Register
              </a>
            </div>

            {/* Cart */}
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition group">
              <FiShoppingCart className="text-xl text-gray-700 group-hover:text-blue-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow-md">
                3
              </span>
            </button>

            {/* Mobile menu and user */}
            <div className="flex md:hidden items-center space-x-3">
              <button className="p-2 rounded-full hover:bg-gray-100 transition">
                <FiSearch className="text-xl text-gray-700 hover:text-blue-600" />
              </button>
              <a href="/login" className="p-2 rounded-full hover:bg-gray-100 transition">
                <FiUser className="text-xl text-gray-700 hover:text-blue-600" />
              </a>
              <button 
                className="p-2 rounded-full hover:bg-gray-100 transition"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <FiMenu className="text-2xl text-gray-700 hover:text-blue-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3 shadow-inner">
            <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2 mb-3">
              <FiSearch className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search Duka+"
                className="bg-transparent outline-none text-sm w-full"
              />
            </div>
            <nav className="flex flex-col space-y-3 text-gray-700 font-medium">
              <a href="#" className="py-2 px-3 rounded-lg hover:bg-gray-100">Home</a>
              <a href="#" className="py-2 px-3 rounded-lg hover:bg-gray-100">Shop</a>
              <a href="#" className="py-2 px-3 rounded-lg hover:bg-gray-100">Deals</a>
              <a href="#" className="py-2 px-3 rounded-lg hover:bg-gray-100">Contact</a>
              <div className="pt-2 border-t border-gray-200">
                <a href="/login" className="block py-2 px-3 rounded-lg hover:bg-gray-100">Login</a>
                <a href="/register" className="block py-2 px-3 rounded-lg bg-blue-600 text-white mt-2">Register</a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;