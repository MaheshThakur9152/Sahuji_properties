import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Home } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Home size={20} fill="currentColor" />
                </div>
                <span className="font-bold text-xl">Sahuji Properties</span>
            </div>
            <p className="text-sm text-gray-400">
              India's most innovative real estate platform. We help you find joy in your search for a home.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">For Partners</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Partner Sites */}
          <div>
            <h3 className="text-white font-bold mb-4">Partner Sites</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Proptiger.com</a></li>
              <li><a href="#" className="hover:text-white">Makaan.com</a></li>
              <li><a href="#" className="hover:text-white">Realtor.com</a></li>
              <li><a href="#" className="hover:text-white">99.co</a></li>
            </ul>
          </div>

          {/* Contact / App */}
          <div>
            <h3 className="text-white font-bold mb-4">Experience on Mobile</h3>
            <div className="flex flex-col gap-3">
               <button className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white py-2 px-4 rounded-lg flex items-center gap-3 transition-colors">
                  <div className="text-2xl"></div>
                  <div className="text-left">
                    <div className="text-[10px] uppercase">Download on the</div>
                    <div className="text-sm font-bold leading-none">App Store</div>
                  </div>
               </button>
               <button className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white py-2 px-4 rounded-lg flex items-center gap-3 transition-colors">
                  <div className="text-2xl">▶</div>
                  <div className="text-left">
                    <div className="text-[10px] uppercase">Get it on</div>
                    <div className="text-sm font-bold leading-none">Google Play</div>
                  </div>
               </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
           &copy; {new Date().getFullYear()} Sahuji Properties. All rights reserved.
        </div>
      </div>
    </footer>
  );
};