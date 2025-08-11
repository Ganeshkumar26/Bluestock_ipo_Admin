import React from 'react';
import { DashboardStats } from '../../types';
import StatsCard from './StatsCard';
import CircularChart from './CircularChart';
import QuickLinks from './QuickLinks';
import MainBoardIPO from './MainBoardIPO';

interface DashboardProps {
  stats: DashboardStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* Left Column - Charts */}
        <div className="md:col-span-2 xl:col-span-1 space-y-4 sm:space-y-6">
          <CircularChart 
            totalIPO={stats.totalIPOs}
            ipoInGain={stats.iposInGain}
            ipoInLoss={stats.iposInLoss}
          />
        </div>
        
        {/* Middle Column - Quick Links */}
        <div className="md:col-span-1 xl:col-span-1">
          <QuickLinks />
        </div>
        
        {/* Right Column - Main Board IPO */}
        <div className="md:col-span-1 xl:col-span-1">
          <MainBoardIPO 
            upcoming={stats.upcoming}
            newListed={stats.newListed}
            ongoing={stats.ongoing}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;