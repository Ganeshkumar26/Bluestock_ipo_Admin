import React from 'react';

interface CircularChartProps {
  totalIPO: number;
  ipoInGain: number;
  ipoInLoss: number;
}

const CircularChart: React.FC<CircularChartProps> = ({ totalIPO, ipoInGain, ipoInLoss }) => {
  const radius = 80;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;
  
  const gainPercentage = (ipoInGain / totalIPO) * 100;
  const lossPercentage = (ipoInLoss / totalIPO) * 100;
  
  const gainOffset = circumference - (gainPercentage / 100) * circumference;
  const lossOffset = circumference - (lossPercentage / 100) * circumference;

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">IPO Dashboard India</h3>
      
      <div className="relative flex justify-center">
        <svg width="160" height="160" className="sm:w-[200px] sm:h-[200px] transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#f3f4f6"
            strokeWidth={strokeWidth}
            fill="none"
          />
          
          {/* IPO in Gain circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#06b6d4"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={gainOffset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          
          {/* IPO in Loss circle */}
          <circle
            cx="80"
            cy="80"
            r={radius - 30}
            stroke="#8b5cf6"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference * 0.7}
            strokeDashoffset={lossOffset * 0.7}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          
          {/* Total IPO circle (center) */}
          <circle
            cx="80"
            cy="80"
            r="40"
            fill="#f97316"
            className="transition-all duration-1000"
          />
          
          {/* Total IPO text */}
          <text
            x="80"
            y="75"
            textAnchor="middle"
            className="fill-white text-lg sm:text-xl font-bold transform rotate-90"
            transform="rotate(90 80 80)"
          >
            {totalIPO}
          </text>
          <text
            x="80"
            y="90"
            textAnchor="middle"
            className="fill-white text-xs sm:text-sm transform rotate-90"
            transform="rotate(90 80 80)"
          >
            Total IPO
          </text>
        </svg>
        
        {/* Legend */}
        <div className="absolute right-0 top-2 sm:top-4 space-y-2 sm:space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-cyan-500 rounded-full"></div>
            <div className="text-xs sm:text-sm">
              <div className="font-semibold text-gray-900">{ipoInGain}</div>
              <div className="text-gray-600">IPO in Gain</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-purple-500 rounded-full"></div>
            <div className="text-xs sm:text-sm">
              <div className="font-semibold text-gray-900">{ipoInLoss}</div>
              <div className="text-gray-600">IPO in Loss</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircularChart;