import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'buy' | 'rent' | 'plot'>('buy');

  return (
    <div className="relative bg-primary-900 pb-16 pt-8 md:pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          className="w-full h-full object-cover opacity-10" 
          alt="Background city"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/50 to-primary-900"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Find Your Perfect Home in India
        </h1>
        <p className="text-primary-100 text-lg md:text-xl mb-8 max-w-2xl">
          Explore top-rated properties, trusted developers, and market insights for better decisions.
        </p>

        {/* Search Box */}
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-2 md:p-3">
          {/* Tabs */}
          <div className="flex gap-1 mb-3 border-b border-gray-100 pb-2 px-2">
            {[
              { id: 'buy', label: 'Buy' },
              { id: 'rent', label: 'Rent' },
              { id: 'plot', label: 'Commercial' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Input Fields */}
          <div className="flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-xl border border-transparent focus-within:border-primary-300 focus-within:bg-white transition-all">
               <MapPin className="text-gray-400" size={20} />
               <select className="bg-transparent border-none outline-none p-3 w-full text-gray-700">
                 <option>Mumbai</option>
                 <option>Pune</option>
                 <option>Bangalore</option>
                 <option>Delhi NCR</option>
               </select>
               <div className="w-px h-6 bg-gray-300 mx-2 hidden md:block"></div>
            </div>
            
            <div className="flex-[2] flex items-center px-4 bg-gray-50 rounded-xl border border-transparent focus-within:border-primary-300 focus-within:bg-white transition-all">
              <Search className="text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search for locality, landmark, project, or builder" 
                className="bg-transparent border-none outline-none p-3 w-full text-gray-700"
              />
            </div>

            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg">
              Search
            </button>
          </div>
        </div>

        {/* Featured Project Highlight - Mimicking the video's hero card */}
        <div className="mt-12 w-full max-w-5xl">
            <div className="bg-white rounded-2xl p-1 shadow-2xl overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/2 p-6 flex flex-col justify-center text-left">
                    <div className="inline-block bg-primary-50 text-primary-700 text-xs font-bold px-2 py-1 rounded mb-3 w-fit">FEATURED PROJECT</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Raj Legacy Satyam A...</h2>
                    <p className="text-gray-500 mb-4">Mira Road East, Mira Road and Beyond...</p>
                    
                    <div className="mb-6">
                        <span className="text-3xl font-bold text-gray-900">Price on Request</span>
                        <p className="text-sm text-gray-500">1, 2, 3 BHK Apartments</p>
                    </div>

                    <button className="bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-colors">
                        View Project
                    </button>
                </div>
                <div className="md:w-1/2 h-64 md:h-auto relative">
                    <img 
                      src="https://picsum.photos/800/600?random=10" 
                      alt="Featured Property" 
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-md">
                        Raj Realty Group
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};