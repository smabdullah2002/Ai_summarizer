import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Brain, Sparkles, Menu, X } from 'lucide-react';

const getUserFromToken = () => {
  const token = localStorage.getItem("token");
  if (token) {
    // Optionally decode JWT for username here
    return { username: "User" };
  }
  return null;
};

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(getUserFromToken());

  useEffect(() => {
    setUser(getUserFromToken());
  }, []);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              EduSpark AI
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden sm:flex space-x-1">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive('/')
                  ? 'bg-blue-100 text-blue-700 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <Link
              to="/summarizer"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive('/summarizer')
                  ? 'bg-blue-100 text-blue-700 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Summarizer</span>
            </Link>

            <Link
              to="/quiz"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive('/quiz')
                  ? 'bg-purple-100 text-purple-700 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
            >
              <Brain className="w-4 h-4" />
              <span>Quiz Generator</span>
            </Link>
            <a href="http://localhost:5176/" className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive('/whiteboard')
                ? 'bg-yellow-100 text-yellow-700 shadow-md'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span>Whiteboard</span>
            </a>
            <Link
              to="/history"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive('/history')
                  ? 'bg-yellow-100 text-yellow-700 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
            >
              <span>History</span>
            </Link>
            {user ? (
              <button
                onClick={handleLogout}
                className="ml-16 flex items-center space-x-2 px-4 py-2 rounded-lg font-medium bg-red-100 text-red-700 shadow-md hover:bg-red-200 transition-all"
              >
                <span className="font-semibold">Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className={`ml-16 flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive('/login')
                    ? 'bg-green-100 text-green-700 shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
              >
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="sm:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="sm:hidden border-t border-gray-200">
            <div className="py-2 space-y-1">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 px-4 py-2 text-base font-medium transition-all duration-300 ${isActive('/')
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>

              <Link
                to="/quiz"
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 px-4 py-2 text-base font-medium transition-all duration-300 ${isActive('/quiz')
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
              >
                <Brain className="w-5 h-5" />
                <span>Quiz Generator</span>
              </Link>
              <Link
                to="/history"
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 px-4 py-2 text-base font-medium transition-all duration-300 ${isActive('/history')
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
              >
                <span>History</span>
              </Link>
              {user ? null : (
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 text-base font-medium bg-red-100 text-red-700 rounded-lg w-full justify-center"
                >
                  <span className="font-semibold">Logout</span>
                </button>
              )}

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;