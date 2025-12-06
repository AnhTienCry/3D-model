import React, { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';

const BMICalculator = () => {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(57);

  // --- Logic tính toán BMI ---
  const { bmi, status, colorClass, percentage } = useMemo(() => {
    const hMeter = height / 100;
    const val = weight / (hMeter * hMeter);
    const bmiVal = val.toFixed(1);
    const numVal = parseFloat(bmiVal);

    let stat = 'Healthy';
    let col = 'text-green-400 bg-green-400/20';
    let per = ((numVal - 15) / (40 - 15)) * 100;
    if (per < 0) per = 0; if (per > 100) per = 100;

    if (numVal < 18.5) { stat = 'Underweight'; col = 'text-blue-400 bg-blue-400/20'; }
    else if (numVal < 25) { stat = "You're Healthy"; col = 'text-green-400 bg-green-400/20'; }
    else if (numVal < 30) { stat = 'Overweight'; col = 'text-yellow-400 bg-yellow-400/20'; }
    else { stat = 'Obese'; col = 'text-red-400 bg-red-400/20'; }

    return { bmi: bmiVal, status: stat, colorClass: col, percentage: per };
  }, [height, weight]);

  // Ruler lines component
  const RulerLines = () => (
    <div className="flex justify-between items-end h-2 mb-1 px-0.5 opacity-40">
      {[...Array(13)].map((_, i) => (
        <div key={i} className={`w-[1px] bg-zinc-800 ${i % 2 === 0 ? 'h-full' : 'h-1/2'}`}></div>
      ))}
    </div>
  );

  return (
    <div className="w-full flex flex-col gap-3">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-base font-bold text-white">BMI Calculator</h2>
        <button className="flex items-center gap-1.5 bg-[#404040] rounded-full px-3 py-1.5 text-[11px] text-gray-300 transition hover:bg-[#4a4a4a]">
          <span>Last Week</span> <ChevronDown size={12} />
        </button>
      </div>

      {/* Main Content: 2 columns layout */}
      <div className="flex gap-3">
        
        {/* Left Column: Height & Weight stacked */}
        <div className="flex flex-col gap-2 w-[120px] flex-shrink-0">
          
          {/* Height Card */}
          <div className="bg-[#FFE8C8] rounded-xl p-2.5 text-zinc-900 relative overflow-hidden">
            <RulerLines />
            <p className="text-zinc-500 text-[9px] font-semibold uppercase tracking-wide">Height</p>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-bold text-zinc-900">{height}</span>
              <span className="text-[10px] text-zinc-500 font-medium">cm</span>
            </div>
            <input type="range" min="120" max="220" value={height} onChange={(e) => setHeight(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
          </div>

          {/* Weight Card */}
          <div className="bg-[#D0F4F9] rounded-xl p-2.5 text-zinc-900 relative overflow-hidden">
            <RulerLines />
            <p className="text-zinc-500 text-[9px] font-semibold uppercase tracking-wide">Weight</p>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-bold text-zinc-900">{weight}</span>
              <span className="text-[10px] text-zinc-500 font-medium">kg</span>
            </div>
            <input type="range" min="40" max="150" value={weight} onChange={(e) => setWeight(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
          </div>
        </div>

        {/* Right Column: BMI Result */}
        <div className="flex-1 bg-[#404040] rounded-xl p-3 flex flex-col justify-between">
          
          {/* Top: Label & Status */}
          <div className="flex justify-between items-start">
            <span className="text-gray-400 text-[9px] uppercase tracking-wide font-medium">Body Mass Index (BMI)</span>
            <span className={`px-2 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-wide ${colorClass}`}>
              {status}
            </span>
          </div>
          
          {/* BMI Value */}
          <div className="text-3xl font-bold text-white my-2">{bmi}</div>

          {/* Gradient Bar */}
          <div className="relative h-1.5 w-full rounded-full overflow-hidden">
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(90deg, #60A5FA 0%, #4ADE80 30%, #FACC15 55%, #FB923C 75%, #F87171 100%)' }}></div>
            <div className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-md border-2 border-[#404040] transition-all duration-300"
              style={{ left: `calc(${percentage}% - 5px)` }}></div>
          </div>

          {/* Scale Numbers */}
          <div className="flex justify-between text-[8px] text-zinc-400 font-medium mt-1.5">
            <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;