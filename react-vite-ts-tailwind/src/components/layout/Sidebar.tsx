import React from 'react';
import { 
  LayoutGrid, 
  Calendar, 
  MessageSquare, 
  History, 
  Settings, 
  LogOut,
  LucideIcon // Import kiểu LucideIcon
} from 'lucide-react';
import { SIDEBAR_MENU } from '../../constants/data';

const Sidebar = () => {
  // Hàm map string -> Component
  const getIcon = (iconName: string) => {
    // Định nghĩa kiểu cho object map
    const icons: Record<string, LucideIcon> = {
      LayoutGrid,
      Calendar,
      MessageSquare,
      History,
      Settings
    };
    
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent size={24} /> : null;
  };

  return (
    <aside className="h-screen w-24 bg-bg-white flex flex-col items-center py-8 fixed left-0 top-0 z-50 border-r border-gray-100 shadow-soft rounded-r-4xl">
      {/* Logo */}
      <div className="mb-12">
        <div className="w-10 h-10 bg-white border-2 border-accent-orange rounded-xl flex items-center justify-center transform rotate-45">
           <div className="w-5 h-5 bg-accent-orange rounded-md transform -rotate-45" />
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 flex flex-col gap-8 w-full px-4">
        {SIDEBAR_MENU.map((item) => (
          <div
            key={item.id}
            className={`
              relative flex items-center justify-center w-full aspect-square rounded-2xl cursor-pointer transition-all duration-300 group
              ${item.active 
                ? 'bg-text-primary text-white shadow-lg shadow-gray-400/50' 
                : 'text-gray-400 hover:bg-gray-50 hover:text-text-primary'
              }
            `}
          >
            {getIcon(item.icon)}
            
            {/* Tooltip */}
            {!item.active && (
              <span className="absolute left-14 bg-text-primary text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </span>
            )}
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="mt-auto pt-8">
        <button className="text-gray-400 hover:text-red-500 transition-colors p-3 rounded-xl hover:bg-red-50 cursor-pointer">
          <LogOut size={24} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;