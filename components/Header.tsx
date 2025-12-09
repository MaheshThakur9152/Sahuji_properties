import React, { useState } from 'react';
import { Menu, X, Home, User, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Buy', hasDropdown: true },
    { name: 'Rent', hasDropdown: true },
    { name: 'Sell', hasDropdown: true },
    { name: 'Home Loans', hasDropdown: false },
    { name: 'Services', hasDropdown: true },
    { name: 'News & Guide', hasDropdown: false },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white">
              <Home size={20} fill="currentColor" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-primary-900">
              Sahuji<span className="font-normal text-gray-900">Properties</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="group relative flex items-center gap-1 cursor-pointer text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors h-16">
                {link.name}
                {link.hasDropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />}
                
                {/* Mega Menu Dropdown Mockup */}
                {link.hasDropdown && (
                  <div className="absolute top-full left-0 w-48 bg-white border border-gray-100 shadow-lg rounded-b-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="p-2 space-y-1">
                      <a href="#" className="block px-4 py-2 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-700 rounded-md">Popular Choices</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-700 rounded-md">New Projects</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-700 rounded-md">Budget Homes</a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-sm font-medium text-gray-700 hover:text-primary-600 flex items-center gap-2">
              <div className="bg-gray-100 p-1.5 rounded-full">
                <User size={16} />
              </div>
              Login
            </button>
            <button className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors shadow-sm hover:shadow-md">
              Post Property <span className="bg-yellow-400 text-primary-900 text-[10px] px-1 rounded ml-1 uppercase">Free</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-primary-600 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3 px-3">
              <button className="w-full text-center py-2 border border-gray-300 rounded-lg font-medium">Login</button>
              <button className="w-full text-center py-2 bg-primary-600 text-white rounded-lg font-medium">Post Property FREE</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};