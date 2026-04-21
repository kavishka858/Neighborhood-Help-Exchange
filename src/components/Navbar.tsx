import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MenuIcon, XIcon, UserIcon, PlusIcon, HomeIcon, ListIcon, BarChart3, Users } from 'lucide-react';
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  
  // Get current user from localStorage
  const userStr = localStorage.getItem('user');
  const currentUser = userStr ? JSON.parse(userStr) : null;
  const isAuthenticated = !!currentUser;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogin = () => {
    navigate('/auth');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/auth');
  };
  return <nav className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <HomeIcon className="h-8 w-8 mr-2" />
              <span className="font-bold text-xl">Neighborhood Help</span>
            </Link>
          </div>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="px-3 py-2 rounded-md hover:bg-indigo-700 transition-colors">
              Home
            </Link>
            <Link to="/create" className="px-3 py-2 rounded-md hover:bg-indigo-700 transition-colors">
              Create Request
            </Link>
            <Link to="/dashboard" className="px-3 py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center gap-1">
              <BarChart3 size={18} />
              Dashboard
            </Link>
            <Link to="/people" className="px-3 py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center gap-1">
              <Users size={18} />
              People
            </Link>
            {isAuthenticated && <Link to="/my-requests" className="px-3 py-2 rounded-md hover:bg-indigo-700 transition-colors">
                My Requests
              </Link>}
            {isAuthenticated ? <button onClick={handleLogout} className="ml-4 px-4 py-2 border border-white rounded-md hover:bg-white hover:text-indigo-600 transition-colors">
                Logout
              </button> : <button onClick={handleLogin} className="ml-4 px-4 py-2 border border-white rounded-md hover:bg-white hover:text-indigo-600 transition-colors">
                Login / Register
              </button>}
          </div>
          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 rounded-md hover:bg-indigo-700 focus:outline-none">
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && <div className="md:hidden bg-indigo-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md hover:bg-indigo-800 transition-colors" onClick={() => setIsMenuOpen(false)}>
              <div className="flex items-center">
                <HomeIcon className="h-5 w-5 mr-2" />
                Home
              </div>
            </Link>
            <Link to="/create" className="block px-3 py-2 rounded-md hover:bg-indigo-800 transition-colors" onClick={() => setIsMenuOpen(false)}>
              <div className="flex items-center">
                <PlusIcon className="h-5 w-5 mr-2" />
                Create Request
              </div>
            </Link>
            <Link to="/dashboard" className="block px-3 py-2 rounded-md hover:bg-indigo-800 transition-colors" onClick={() => setIsMenuOpen(false)}>
              <div className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Dashboard
              </div>
            </Link>
            <Link to="/people" className="block px-3 py-2 rounded-md hover:bg-indigo-800 transition-colors" onClick={() => setIsMenuOpen(false)}>
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                People
              </div>
            </Link>
            {isAuthenticated && <Link to="/my-requests" className="block px-3 py-2 rounded-md hover:bg-indigo-800 transition-colors" onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center">
                  <ListIcon className="h-5 w-5 mr-2" />
                  My Requests
                </div>
              </Link>}
            {isAuthenticated ? <button onClick={() => {
          handleLogout();
          setIsMenuOpen(false);
        }} className="w-full text-left px-3 py-2 rounded-md hover:bg-indigo-800 transition-colors">
                Logout
              </button> : <Link to="/auth" className="block px-3 py-2 rounded-md hover:bg-indigo-800 transition-colors" onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center">
                  <UserIcon className="h-5 w-5 mr-2" />
                  Login / Register
                </div>
              </Link>}
          </div>
        </div>}
    </nav>;
};
export default Navbar;