import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const BodyVisual = () => {
  return (
    <div className="w-full h-full flex flex-col">
      
      {/* Header Section */}
      <div className="flex-shrink-0 mb-2">
        <h3 className="text-base font-bold text-white mb-0.5">Body Measurements</h3>
        <p className="text-[10px] text-gray-400">Last checked 2 Days Ago</p>
        
        {/* Body Shape Badge */}
        <div className="inline-block bg-[#404040] px-2.5 py-1 rounded-lg mt-1.5">
          <span className="text-[10px] text-gray-300 font-medium">Inverted Triangle Body Shape</span>
        </div>
      </div>

      {/* Main Content: Stats + Body Image */}
      <div className="flex-1 flex items-stretch gap-2.5 min-h-0">
        
        {/* Left: Stats Cards */}
        <div className="flex flex-col gap-2 w-[110px] flex-shrink-0 justify-center">
          
          {/* Chest Card */}
          <div className="bg-white rounded-lg p-2.5 shadow-md">
            <p className="text-gray-500 text-[9px] font-semibold uppercase mb-0.5">Chest (in)</p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-gray-800">44.5</span>
              <ArrowUp size={14} className="text-red-500" />
            </div>
          </div>
          
          {/* Waist Card */}
          <div className="bg-white rounded-lg p-2.5 shadow-md">
            <p className="text-gray-500 text-[9px] font-semibold uppercase mb-0.5">Waist (in)</p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-gray-800">34</span>
              <ArrowDown size={14} className="text-green-500" />
            </div>
          </div>

          {/* Hip Card */}
          <div className="bg-white rounded-lg p-2.5 shadow-md">
            <p className="text-gray-500 text-[9px] font-semibold uppercase mb-0.5">Hip (in)</p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-gray-800">42.5</span>
              <ArrowDown size={14} className="text-green-500" />
            </div>
          </div>
        </div>

        {/* Right: Body Figure SVG */}
        <div className="flex-1 flex items-end justify-center min-w-0">
          <svg 
            viewBox="0 0 180 380" 
            className="w-auto h-full max-h-full drop-shadow-xl"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <linearGradient id="skinGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#FFDBC3" />
                <stop offset="100%" stopColor="#F5CBA7" />
              </linearGradient>
            </defs>
            
            {/* Head */}
            <ellipse cx="90" cy="35" rx="22" ry="28" fill="url(#skinGrad)" />
            
            {/* Neck */}
            <rect x="80" y="60" width="20" height="15" fill="url(#skinGrad)" />
            
            {/* Body/Torso */}
            <path d="M55,75 Q40,80 35,100 L30,180 Q28,195 45,195 L50,190 L55,160 L55,250 L60,320 L65,350 L80,355 L90,310 L100,355 L115,350 L120,320 L125,250 L125,160 L130,190 L135,195 Q152,195 150,180 L145,100 Q140,80 125,75 Z" fill="url(#skinGrad)" />
            
            {/* Tank Top */}
            <path d="M55,75 Q90,85 125,75 L130,95 L125,180 Q90,190 55,180 L50,95 Z" fill="#FFFFFF" opacity="0.9" />
            
            {/* Shorts */}
            <path d="M55,200 L125,200 L130,250 Q90,260 50,250 Z" fill="#1a1a1a" />
            <path d="M55,250 L65,320 L85,315 L90,260" fill="#1a1a1a" />
            <path d="M125,250 L115,320 L95,315 L90,260" fill="#1a1a1a" />
            
            {/* Shoes */}
            <ellipse cx="72" cy="360" rx="15" ry="8" fill="#2a2a2a" />
            <ellipse cx="108" cy="360" rx="15" ry="8" fill="#2a2a2a" />
            <path d="M60,355 L85,355 L82,365 Q70,368 60,360 Z" fill="#333" />
            <path d="M120,355 L95,355 L98,365 Q110,368 120,360 Z" fill="#333" />
            
            {/* Measurement Rings */}
            <ellipse cx="90" cy="105" rx="52" ry="12" fill="none" stroke="#EF4444" strokeWidth="2" opacity="0.8" />
            <ellipse cx="90" cy="175" rx="42" ry="10" fill="none" stroke="#EF4444" strokeWidth="2" opacity="0.8" />
            <ellipse cx="90" cy="215" rx="48" ry="11" fill="none" stroke="#EF4444" strokeWidth="2" opacity="0.8" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default BodyVisual;