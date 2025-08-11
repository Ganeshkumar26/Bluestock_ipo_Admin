import React from 'react';

interface MainBoardIPOProps {
  upcoming: number;
  newListed: number;
  ongoing: number;
}

const MainBoardIPO: React.FC<MainBoardIPOProps> = ({ upcoming, newListed, ongoing }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900">Main Board IPO</h3>
        <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800">View Report</button>
      </div>
      
      <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">From 01 Jan 2024</p>
      
      <div className="relative">
        {/* Donut Chart */}
        <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto relative">
          <svg width="160" height="160" className="sm:w-[192px] sm:h-[192px] transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="80"
              stroke="#e5e7eb"
              strokeWidth="16"
              fill="none"
            />
            <circle
              cx="80"
              cy="80"
              r="80"
              stroke="#3b82f6"
              strokeWidth="16"
              fill="none"
              strokeDasharray={`${(upcoming / (upcoming + newListed + ongoing)) * 502} 502`}
              strokeLinecap="round"
            />
            <circle
              cx="80"
              cy="80"
              r="80"
              stroke="#8b5cf6"
              strokeWidth="16"
              fill="none"
              strokeDasharray={`${(newListed / (upcoming + newListed + ongoing)) * 502} 502`}
              strokeDashoffset={`-${(upcoming / (upcoming + newListed + ongoing)) * 502}`}
              strokeLinecap="round"
            />
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="bg-gray-800 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-center">
              <div className="text-xs text-gray-300 hidden sm:block">Afternoon</div>
              <div className="text-xs text-gray-300 hidden sm:block">IPO NSE BSE</div>
              <div className="text-xl sm:text-2xl font-bold">{ongoing}</div>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></div>
              <span className="text-xs sm:text-sm text-gray-600">Upcoming</span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-gray-900">{upcoming}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full"></div>
              <span className="text-xs sm:text-sm text-gray-600">New Listed</span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-gray-900">{newListed}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-xs sm:text-sm text-gray-600">Ongoing</span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-gray-900">{ongoing}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainBoardIPO;