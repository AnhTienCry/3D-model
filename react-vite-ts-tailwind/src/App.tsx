import React from 'react';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import RightPanel from './components/dashboard/RightPanel';

function App() {
  return (
    <MainLayout>
      {/* Flex layout với tỷ lệ cố định: 70% Dashboard, 30% RightPanel */}
      <div className="flex h-full w-full gap-2 overflow-hidden">
        
        {/* Cột trái: Dashboard - 70% không gian */}
        <div className="hidden xl:flex xl:flex-[70] h-full flex-col min-h-0 min-w-0">
          <Dashboard />
        </div>
        
        {/* Mobile: Dashboard full width */}
        <div className="flex xl:hidden flex-1 h-full flex-col min-h-0 min-w-0">
          <Dashboard />
        </div>

        {/* Cột phải: Right Panel - 30% không gian */}
        <div className="hidden xl:flex xl:flex-[30] h-full flex-shrink-0 min-w-0 overflow-hidden">
          <RightPanel />
        </div>
        
      </div>
    </MainLayout>
  );
}

export default App;