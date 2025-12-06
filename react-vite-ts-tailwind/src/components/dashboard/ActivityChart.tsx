import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { ACTIVITY_DATA } from '../../constants/data';
// ... imports giữ nguyên

const ActivityChart = () => {
  return (
    // Giảm padding xuống p-4, bo góc rounded-3xl
    <div className="bg-bg-white p-4 rounded-3xl shadow-soft h-full flex flex-col">
      
      {/* Header nhỏ lại */}
      <div className="flex justify-between items-center mb-2 flex-shrink-0">
        <h3 className="text-base font-bold text-text-primary">Activity Growth</h3>
        <select className="bg-bg-light border-none text-text-secondary text-xs font-medium py-1.5 px-3 rounded-lg cursor-pointer outline-none">
          <option>Jan 2021</option>
          <option>Feb 2021</option>
        </select>
      </div>

      {/* Biểu đồ */}
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={ACTIVITY_DATA}
            margin={{ top: 5, right: 0, left: -25, bottom: 0 }}
            barGap={6}
          >
            {/* Các thành phần CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar giữ nguyên */}
            {/* Chỉ cần chỉnh fontSize của Axis nhỏ lại nếu cần */}
             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} dy={5} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
            <Tooltip 
              cursor={{ fill: '#F3F4F6' }}
              contentStyle={{ borderRadius: '8px', fontSize: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
            />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
            <Bar dataKey="aerobics" name="Aerobics" fill="#E95D5C" radius={[3, 3, 3, 3]} barSize={6} />
            <Bar dataKey="yoga" name="Yoga" fill="#478F96" radius={[3, 3, 3, 3]} barSize={6} />
            <Bar dataKey="meditation" name="Meditation" fill="#F3A53F" radius={[3, 3, 3, 3]} barSize={6} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ActivityChart;