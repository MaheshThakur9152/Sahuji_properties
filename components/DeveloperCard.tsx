import React from 'react';
import { Developer } from '../types';
import { Building2 } from 'lucide-react';

interface DeveloperCardProps {
  developer: Developer;
}

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ developer }) => {
  return (
    <div className="min-w-[300px] bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 font-bold text-xl overflow-hidden">
           {/* Placeholder for Logo if image fails */}
           {developer.logo ? (
             <img src={developer.logo} alt={developer.name} className="w-full h-full object-cover" />
           ) : (
             <Building2 />
           )}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">{developer.totalProjects}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">Projects</div>
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-1">{developer.name}</h3>
      <div className="text-sm text-gray-500 mb-3">Est. {developer.estYear}</div>
      
      <p className="text-sm text-gray-600 line-clamp-3 mb-4 h-16">
        {developer.description}
      </p>

      <div className="flex items-center text-primary-600 font-medium text-sm hover:underline">
        View All Projects
      </div>
    </div>
  );
};