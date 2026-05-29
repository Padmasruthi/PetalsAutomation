import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Heart,
  RefreshCw,
  ShoppingBag,
  User,
  ChevronDown
} from 'lucide-react';

import logo from '../assets/images/logo/petals_logo.png';
import gem_logo from '../assets/images/logo/petals_gem.png';

import '../styles/Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', type: 'link', href: '/' },
    { name: 'ABOUT US', type: 'link', href: '/about-us' },
    {
      name: 'WHAT WE DO?',
      type: 'dropdown',
      items: ['Products', 'Accessories', 'SpellIoT', 'Pramoj', 'Code Editor', 'LMS']
    },
    { name: 'CAREERS', type: 'link', href: '#careers' },
    { name: 'BLOG', type: 'link', href: '#blog' },
    { name: 'CONTACT US', type: 'link', href: '/contact-us' }];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-3 sm:px-5 lg:px-8 pt-3 sm:pt-4 transition-all duration-300 ptl-floating-nav-container">
      <nav
        className={`w-full max-w-[1440px] mx-auto rounded-2xl border transition-all duration-300 ${isScrolled
            ? 'ptl-glass-surface shadow-md'
            : 'bg-white/90 backdrop-blur-md shadow-sm'
          }`}
        style={{ borderColor: 'var(--ptl-border)' }}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[78px] sm:h-[88px] lg:h-[96px]">

            {/* LEFT SECTION */}
            <Link to="/" className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <img
                src={logo}
                alt="Petals Automation"
                className="ptl-logo-primary transition-transform duration-200 active:scale-95"
              />
              <div className="h-8 sm:h-10 w-[1px] bg-gray-200"></div>
              <img
                src={gem_logo}
                alt="GeM"
                className="ptl-logo-secondary"
              />
            </Link>

            {/* CENTER SECTION */}
            <div className="hidden lg:flex items-center space-x-7 xl:space-x-9">
              {navLinks.map((link) => {
                if (link.type === 'dropdown') {
                  return (
                    <div key={link.name} className="relative ptl-dropdown-trigger py-6 group">
                      <button className="flex items-center text-sm font-bold tracking-wider uppercase transition-colors duration-200 space-x-1 text-gray-800 hover:text-red-600">
                        <span>{link.name}</span>
                        <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" style={{ color: 'var(--ptl-crimson)' }} />
                      </button>
                      <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-xl py-2.5 border ptl-dropdown-menu z-50" style={{ borderColor: 'var(--ptl-border)' }}>
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t border-l rotate-45" style={{ borderColor: 'var(--ptl-border)' }}></div>
                        {link.items.map((item) => (
                          <Link
                            key={item}
                            to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 font-semibold transition-all duration-150"
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`text-sm font-bold tracking-wider uppercase transition-colors duration-200 ${isActive(link.href) ? 'ptl-nav-active' : 'text-gray-800 hover:text-red-600'
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* RIGHT SECTION */}
            <div className="hidden lg:flex items-center space-x-4">
              <a href="#" className="flex items-center space-x-2 px-2 py-1 rounded-lg hover:bg-gray-100/60 transition-colors">
                <div className="p-1.5 bg-gray-100 rounded-full">
                  <User className="w-4 h-4 text-gray-700" />
                </div>
                <span className="text-sm font-bold text-gray-700">Petal</span>
              </a>
              <a href="#" className="relative p-2 bg-gray-100 rounded-full hover:bg-red-50 transition-colors">
                <Heart className="w-4 h-4 text-gray-700 hover:text-red-600" />
                <span className="ptl-badge-ping">0</span>
              </a>
              <a href="#" className="relative p-2 bg-gray-100 rounded-full hover:bg-red-50 transition-colors">
                <RefreshCw className="w-4 h-4 text-gray-700 hover:text-red-600" />
                <span className="ptl-badge-ping">0</span>
              </a>
              <a href="#" className="relative p-2 bg-gray-900 rounded-full hover:bg-red-600 transition-all duration-200 hover:scale-105">
                <ShoppingBag className="w-4 h-4 text-white" />
                <span className="ptl-badge-ping">0</span>
              </a>
            </div>

            {/* MOBILE SECTION */}
            <div className="flex lg:hidden items-center gap-2">
              <a href="#" className="relative p-2 bg-gray-900 rounded-full active:scale-95 transition-transform">
                <ShoppingBag className="w-4 h-4 text-white" />
                <span className="ptl-badge-ping">0</span>
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-xl text-gray-700 hover:text-red-600 hover:bg-gray-100 active:scale-90 transition-all duration-200"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="lg:hidden absolute left-0 w-full mt-2 rounded-2xl border overflow-hidden ptl-mobile-menu ptl-mobile-blur" style={{ borderColor: 'var(--ptl-border)' }}>
            <div className="px-5 py-5 space-y-2">
              {navLinks.map((link) => {
                if (link.type === 'dropdown') {
                  return (
                    <div key={link.name} className="border-b border-gray-100 pb-2">
                      <button onClick={() => setMobileDropdown(!mobileDropdown)} className="w-full flex items-center justify-between py-3">
                        <span className="text-sm font-bold tracking-wide text-gray-800">{link.name}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileDropdown ? 'rotate-180' : ''}`} />
                      </button>
                      {mobileDropdown && (
                        <div className="mt-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
                          {link.items.map((item) => (
                            <Link
                              key={item}
                              to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                              onClick={() => setIsOpen(false)}
                              className="block px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                            >
                              {item}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-3 border-b border-gray-100 text-sm font-bold tracking-wide uppercase transition-colors ${isActive(link.href) ? 'text-red-600' : 'text-gray-800'
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="grid grid-cols-3 gap-3 pt-5">
                <a href="#" className="flex flex-col items-center justify-center py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <User className="w-4 h-4 text-gray-700" />
                  <span className="mt-1 text-[11px] font-bold text-gray-600">Profile</span>
                </a>
                <a href="#" className="relative flex flex-col items-center justify-center py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <Heart className="w-4 h-4 text-gray-700" />
                  <span className="mt-1 text-[11px] font-bold text-gray-600">Wishlist</span>
                  <span className="absolute top-2 right-5 bg-red-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
                </a>
                <a href="#" className="relative flex flex-col items-center justify-center py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <RefreshCw className="w-4 h-4 text-gray-700" />
                  <span className="mt-1 text-[11px] font-bold text-gray-600">Compare</span>
                  <span className="absolute top-2 right-5 bg-red-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}