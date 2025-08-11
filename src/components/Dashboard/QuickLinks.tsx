import React from 'react';
import { ExternalLink } from 'lucide-react';

const QuickLinks: React.FC = () => {
  const links = [
    { name: 'NSE India', url: 'https://www.nseindia.com', logo: '🏛️' },
    { name: 'BSE India', url: 'https://www.bseindia.com', logo: '🏢' },
    { name: 'SEBI', url: 'https://www.sebi.gov.in', logo: '⚖️' },
    { name: 'Money Control', url: 'https://www.moneycontrol.com', logo: '💰' },
  ];

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
      <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
        Adipiscing elit, sed do eiusmod tempor
      </p>
      
      <div className="space-y-3 sm:space-y-4">
        {links.map((link, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <span className="text-lg sm:text-2xl">{link.logo}</span>
              <span className="text-xs sm:text-sm font-medium text-gray-900">{link.name}</span>
            </div>
            <button 
              onClick={() => window.open(link.url, '_blank')}
              className="px-2 sm:px-3 py-1 text-xs text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 whitespace-nowrap"
            >
              Visit Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;