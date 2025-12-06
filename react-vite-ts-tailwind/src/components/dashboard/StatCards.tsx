import React from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Droplet, Heart, Activity, LucideIcon } from 'lucide-react';
import { HEALTH_STATS, HealthStat } from '../../constants/data';

const iconMap: Record<string, LucideIcon> = {
  Droplet,
  Heart,
  Activity,
};

const sparkData = [
  { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 }, 
  { value: 18 }, { value: 25 }, { value: 22 }, { value: 30 }
];

const StatCards = () => {
  return (
    // Giảm gap xuống còn gap-4
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {HEALTH_STATS.map((stat: HealthStat) => {
        const Icon = iconMap[stat.icon];

        return (
          <div 
            key={stat.id}
            // Giảm padding xuống p-4, bo góc nhỏ hơn xíu rounded-2xl
            className={`relative p-4 rounded-2xl overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-md ${stat.theme.bg}`}
          >
            {/* Header: Icon & Title nhỏ lại */}
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                {Icon && <Icon className={stat.theme.text} size={18} />}
              </div>
              <span className="font-semibold text-gray-700 text-sm">
                {stat.title}
              </span>
            </div>

            {/* Value: Giảm size chữ */}
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-2xl font-bold text-text-primary">
                {stat.value}
              </span>
              {stat.subValue && (
                <span className="text-lg text-gray-500 font-medium">
                  {stat.subValue}
                </span>
              )}
              <span className="text-xs text-gray-500 font-medium ml-1">
                {stat.unit}
              </span>
            </div>

            {/* Status Badge: Nhỏ lại */}
            <div className={`
              inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold mb-2
              bg-white/60 border border-white/50 backdrop-blur-sm
              ${stat.theme.text}
            `}>
              {stat.status}
            </div>

            {/* Mini Chart: Giảm chiều cao xuống h-12 */}
            <div className="absolute bottom-0 left-0 right-0 h-12 opacity-50">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparkData}>
                  <defs>
                    <linearGradient id={`gradient-${stat.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={stat.theme.chartColor} stopOpacity={0.8}/>
                      <stop offset="95%" stopColor={stat.theme.chartColor} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke={stat.theme.chartColor} 
                    fill={`url(#gradient-${stat.id})`} 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;