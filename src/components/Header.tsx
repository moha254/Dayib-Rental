import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Car Rentals', path: '/rentals' },
    { name: 'Car Sales', path: '/sales' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-black shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-yellow-500 transition-colors">
            <img src="/img/dayiblogo.jpeg" alt="Dayib Logo" className="h-10 w-auto" />
            <span className="text-xl font-bold ml-2">Dayib Rental & Auto Sales</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'text-yellow-500 border-b-2 border-yellow-500'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Call Button */}
          <div className="hidden md:flex">
            <a
              href="tel:+254720525060"
              className="flex items-center justify-center px-4 py-2 border border-yellow-500 rounded-md shadow-sm text-sm font-medium text-yellow-500 hover:bg-yellow-500 hover:text-black transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-yellow-500"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-black shadow-lg border-t border-gray-800">
            <nav className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yellow-500 hover:bg-gray-800`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="https://wa.me/254720525060"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition-colors mt-4"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.5 14.4l-2.8-1.2c-.2-.1-.5-.1-.7 0l-1.7.9c-.5.2-1-.1-1.1-.6-.2-.9-.3-2 .1-3.3.2-.5.7-.9 1.2-1.1.5-.2 1.2-.3 1.8-.1.3.1.6.3.9.5.2.2.5.2.7 0 .6-.5 1.4-.8 2.2-.8.9 0 1.7.3 2.3.9.6.6 1 1.4 1 2.3 0 .8-.3 1.6-.8 2.2-.2.2-.2.5 0 .7.2.3.4.6.5.9.2.6.1 1.3-.1 1.8-.2.5-.6.9-1.1 1.1-.9.3-2.4.6-3.3.1-.5-.2-.8-.7-.6-1.1.1-.3.4-.5.7-.6l.9-1.7c.1-.2.1-.5 0-.7l-1.2-2.8z"></path>
                  <path d="M12 2C6.5 2 2 6.5 2 12c0 2.1.6 4.1 1.6 5.8L2 22l4.2-1.6c1.7 1 3.7 1.6 5.8 1.6 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18c-1.8 0-3.5-.5-5-1.3l-.4-.2-3.8 1 1-3.8-.2-.4c-.8-1.5-1.3-3.2-1.3-5C3 7.6 7 3.5 12 3.5S21 7.6 21 12.5 17 21.5 12 21.5z"></path>
                </svg>
                <span>WhatsApp Us</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;