import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InsightsSection } from './components/InsightsSection';
import { PropertyCard } from './components/PropertyCard';
import { DeveloperCard } from './components/DeveloperCard';
import { ChatWidget } from './components/ChatWidget';
import { Property, Developer } from './types';
import { ArrowRight } from 'lucide-react';

// Mock Data
const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'PNK Tiara Hills Phase I',
    location: 'Mira Road, Mumbai',
    price: '₹42.15 L - 66.87 L',
    bhk: '1, 2 BHK',
    area: '450 - 680',
    builder: 'PNK Group',
    image: 'https://picsum.photos/600/400?random=1',
    tags: ['Under Construction'],
    isNew: true
  },
  {
    id: '2',
    title: 'Seven Eleven Apna Ghar',
    location: 'Borivali East, Mumbai',
    price: '₹25.3 L - 51.09 L',
    bhk: '1 RK, 1 BHK',
    area: '300 - 450',
    builder: 'Seven Eleven',
    image: 'https://picsum.photos/600/400?random=2',
    tags: ['Affordable'],
    isNew: false
  },
  {
    id: '3',
    title: 'Satellite Aarambh',
    location: 'Kandivali East, Mumbai',
    price: '₹45.63 L Onwards',
    bhk: '1 BHK',
    area: '380',
    builder: 'Group Satellite',
    image: 'https://picsum.photos/600/400?random=3',
    tags: ['Ready to Move'],
    isNew: true
  },
  {
    id: '4',
    title: 'Ekta Parksville',
    location: 'Virar West, Mumbai',
    price: '₹26.17 L - 68.87 L',
    bhk: '1, 2, 3 BHK',
    area: '400 - 900',
    builder: 'Ekta World',
    image: 'https://picsum.photos/600/400?random=4',
    tags: ['Luxury'],
    isNew: false
  }
];

const MOCK_DEVELOPERS: Developer[] = [
  {
    id: '1',
    name: 'Avant Group',
    logo: 'https://picsum.photos/100/100?random=10',
    estYear: 2010,
    totalProjects: 9,
    description: 'Avant Group is a forward-thinking real estate developer dedicated to empowering young India with lifestyle homes.'
  },
  {
    id: '2',
    name: 'Romell Group',
    logo: 'https://picsum.photos/100/100?random=11',
    estYear: 1996,
    totalProjects: 42,
    description: 'Romell Group is the patron name in the field of real estate. The firm aims to endow people with modern generation homes.'
  },
  {
    id: '3',
    name: 'Multi Space Devs',
    logo: '',
    estYear: 2015,
    totalProjects: 3,
    description: 'For those looking to buy a residential property, here comes one of the choicest offerings in Western Mumbai.'
  },
  {
    id: '4',
    name: 'Godrej Properties',
    logo: 'https://picsum.photos/100/100?random=13',
    estYear: 1897,
    totalProjects: 85,
    description: 'The Godrej Group comprises of a varied business portfolio that includes real estate development.'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        <HeroSection />

        {/* Featured Developers Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Developers</h2>
              <p className="text-gray-500 mt-2">Prominent real-estate builders</p>
            </div>
            <button className="hidden md:flex items-center text-primary-600 font-semibold hover:gap-2 transition-all">
              See All <ArrowRight size={18} className="ml-1" />
            </button>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 hide-scrollbar snap-x">
             {MOCK_DEVELOPERS.map(dev => (
                <div key={dev.id} className="snap-start">
                  <DeveloperCard developer={dev} />
                </div>
             ))}
          </div>
        </section>

        {/* Insights Section */}
        <InsightsSection />

        {/* Newly Added Properties Section */}
        <section className="py-16 bg-gray-100">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-10">
                <h2 className="text-3xl font-bold text-gray-900">Newly-added properties</h2>
                <p className="text-gray-500 mt-2">Fresh listings to check out today</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MOCK_PROPERTIES.map(prop => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>

              <div className="mt-12 text-center">
                 <button className="border-2 border-primary-600 text-primary-600 font-bold py-3 px-8 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300">
                    View All 1500+ New Listings
                 </button>
              </div>
           </div>
        </section>

        {/* SEO / Top Links Section */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse top links to search your home</h2>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-8 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">People Also Search For</h4>
                  <ul className="space-y-2 text-gray-500">
                    <li><a href="#" className="hover:text-primary-600">Studio Apartments in Mumbai</a></li>
                    <li><a href="#" className="hover:text-primary-600">Duplex in Mumbai</a></li>
                    <li><a href="#" className="hover:text-primary-600">Resale House in Mumbai</a></li>
                    <li><a href="#" className="hover:text-primary-600">Townships in Mumbai</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">Popular Localities</h4>
                  <ul className="space-y-2 text-gray-500">
                    <li><a href="#" className="hover:text-primary-600">Flats in Thane</a></li>
                    <li><a href="#" className="hover:text-primary-600">Flats in Navi Mumbai</a></li>
                    <li><a href="#" className="hover:text-primary-600">Flats in Andheri</a></li>
                    <li><a href="#" className="hover:text-primary-600">Flats in Bandra</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">Builders</h4>
                  <ul className="space-y-2 text-gray-500">
                    <li><a href="#" className="hover:text-primary-600">Lodha Group</a></li>
                    <li><a href="#" className="hover:text-primary-600">Godrej Properties</a></li>
                    <li><a href="#" className="hover:text-primary-600">Oberoi Realty</a></li>
                    <li><a href="#" className="hover:text-primary-600">Hiranandani Group</a></li>
                  </ul>
                </div>
                 <div>
                  <h4 className="font-semibold text-gray-700 mb-3">Trending</h4>
                  <ul className="space-y-2 text-gray-500">
                    <li><a href="#" className="hover:text-primary-600">Property Rates in Mumbai</a></li>
                    <li><a href="#" className="hover:text-primary-600">Real Estate News</a></li>
                    <li><a href="#" className="hover:text-primary-600">Home Loan Interest Rates</a></li>
                  </ul>
                </div>
             </div>
          </div>
        </section>

      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;