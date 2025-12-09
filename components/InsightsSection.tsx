import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Jan', price: 12000 },
  { name: 'Feb', price: 12500 },
  { name: 'Mar', price: 12300 },
  { name: 'Apr', price: 12800 },
  { name: 'May', price: 13200 },
  { name: 'Jun', price: 13500 },
];

export const InsightsSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Research and Insights</h2>
          <p className="text-gray-500 mt-2">Explore real estate insights to make informed decisions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Price Trends Card */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-6 hover:border-primary-200 transition-colors group">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">Price Trends</h3>
                    <p className="text-sm text-gray-500">Avg. Property Prices in Mumbai</p>
                </div>
                <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                    <TrendingUp size={24} />
                </div>
            </div>
            
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <Line type="monotone" dataKey="price" stroke="#7e22ce" strokeWidth={3} dot={false} />
                  <Tooltip 
                    contentStyle={{ border: 'none', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#7e22ce', fontWeight: 'bold' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-green-600 font-bold flex items-center gap-1">
                    <ArrowUpRight size={16} /> 12.5%
                </span>
                <span className="text-gray-400">vs last year</span>
            </div>
          </div>

           {/* City Insights Card */}
           <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-6 hover:border-primary-200 transition-colors group">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">City Demand</h3>
                    <p className="text-sm text-gray-500">Top searched localities</p>
                </div>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <MapPinIcon size={24} />
                </div>
            </div>
            
            <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="price" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPrice)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
             <div className="mt-4 text-sm text-gray-500">
                Thane West is trending this week.
            </div>
          </div>

          {/* Housing Research Card */}
           <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-6 hover:border-primary-200 transition-colors flex flex-col justify-between group">
             <div>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">Housing Research</h3>
                        <p className="text-sm text-gray-500">Expert analysis & reports</p>
                    </div>
                </div>
                <p className="text-gray-600 mb-6 text-sm">
                    Read our latest annual report on real estate growth in Tier-2 cities in India.
                </p>
                <div className="space-y-3">
                    {['Market Sentiment Index', 'Rental Yield Report 2024', 'Infra Watch: Metro'].map(item => (
                        <div key={item} className="flex items-center gap-2 text-sm text-gray-700 p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
                            {item}
                        </div>
                    ))}
                </div>
             </div>
             <button className="mt-6 text-primary-600 font-semibold text-sm hover:underline flex items-center gap-1">
                Read All Reports <ArrowUpRight size={14} />
             </button>
          </div>

        </div>
      </div>
    </section>
  );
};

const MapPinIcon = ({size}: {size: number}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
)
