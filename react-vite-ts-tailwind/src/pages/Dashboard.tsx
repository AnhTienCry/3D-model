import React from 'react';
import StatCards from '../components/dashboard/StatCards';
import ActivityChart from '../components/dashboard/ActivityChart';
import { Search, Bell } from 'lucide-react';

const Dashboard = () => {
  return (
    // Layout với tỷ lệ cố định
    <div className="flex flex-col h-full gap-3">
      
      {/* 1. Header - Compact */}
      <header className="flex justify-between items-center flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Health Overview</h1>
          <p className="text-text-secondary text-[11px] mt-0.5">06/12/2025</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 bg-white rounded-lg text-gray-400 hover:text-accent-orange shadow-sm transition-colors">
            <Search size={16} />
          </button>
          <button className="p-2 bg-white rounded-lg text-gray-400 hover:text-accent-orange shadow-sm transition-colors relative">
            <Bell size={16} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
          </button>
        </div>
      </header>

      {/* 2. Stats Cards - 20% */}
      <div className="flex-[20] min-h-0">
        <StatCards />
      </div>

      {/* 3. Biểu đồ - 60% */}
      <div className="flex-[60] min-h-0">
        <ActivityChart />
      </div>

      {/* 4. Lịch hẹn - 20% */}
      <div className="flex-[20] min-h-0 bg-white p-2.5 rounded-2xl shadow-soft flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-bold text-text-primary text-sm">Upcoming Appointment</span>
          <span className="text-xs text-text-secondary">Anh Tien Cry</span>
        </div>
        <div className="bg-bg-light px-2.5 py-1 rounded-lg text-xs font-semibold text-accent-orange">
          06/12/2025
        </div>
      </div>
    </div>
  );
};

export default Dashboard;