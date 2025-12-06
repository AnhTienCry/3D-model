import React from 'react';
import Sidebar from './Sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    // Giữ nguyên h-screen w-screen ở root
    <div className="flex h-screen w-screen bg-bg-light font-sans overflow-hidden text-text-primary">
      
      {/* Sidebar cố định */}
      <div className="w-24 flex-shrink-0 relative z-50 h-full">
        <Sidebar />
      </div>

      {/* Khu vực nội dung chính */}
      {/* THAY ĐỔI: Sử dụng overflow-y-auto để cho phép nội dung cuộn */}
      <main className="flex-1 h-full relative flex flex-col overflow-y-auto"> 
        {/* Container đệm */}
        <div className="h-full w-full max-w-[1920px] mx-auto p-2 md:p-3 lg:p-4">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;