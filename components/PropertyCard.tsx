import React from 'react';
import { Property } from '../types';
import { Heart, MapPin, ArrowRight } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  featured?: boolean;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, featured = false }) => {
  return (
    <div className={`group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 ${featured ? 'md:flex md:flex-row' : 'flex-col'}`}>
      
      {/* Image Container */}
      <div className={`relative overflow-hidden ${featured ? 'md:w-2/5 h-64 md:h-auto' : 'w-full h-56'}`}>
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {property.isNew && (
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
              NEW LAUNCH
            </span>
          )}
          <span className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
            RERA
          </span>
        </div>
        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white text-gray-600 hover:text-red-500 transition-colors shadow-sm">
          <Heart size={18} />
        </button>
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
        <div className="absolute bottom-3 left-3 text-white font-medium drop-shadow-md">
           {property.builder}
        </div>
      </div>

      {/* Content */}
      <div className={`p-5 flex flex-col justify-between ${featured ? 'md:w-3/5' : 'w-full'}`}>
        <div>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-700 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center text-gray-500 mt-1 mb-3 text-sm">
            <MapPin size={14} className="mr-1" />
            {property.location}
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {property.tags?.map((tag, idx) => (
              <span key={idx} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>

          <div className="mb-4">
             <span className="text-sm text-gray-500 block">Starting from</span>
             <span className="text-2xl font-bold text-gray-900">{property.price}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4 border-t border-gray-100 pt-3">
             <div className="flex flex-col">
                <span className="font-semibold text-gray-900">{property.bhk}</span>
                <span className="text-xs">Config</span>
             </div>
             <div className="w-px h-8 bg-gray-200"></div>
             <div className="flex flex-col">
                <span className="font-semibold text-gray-900">{property.area}</span>
                <span className="text-xs">Sq. Ft.</span>
             </div>
          </div>
        </div>

        <button className="w-full mt-auto bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
          Contact Seller <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};