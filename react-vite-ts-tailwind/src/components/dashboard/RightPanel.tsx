import React from 'react';
import BodyVisual from './BodyVisual';
import BMICalculator from './BMICalculator';

const RightPanel = () => {
    return (
        // Panel với nền đen, bo góc trái, KHÔNG cuộn - hiển thị nguyên vẹn
        <div className="relative h-full w-full bg-[#303030] rounded-l-[28px] border-l border-[#F1F1F1]/30 overflow-hidden">
            
            {/* Nội dung với padding nhỏ */}
            <div className="h-full w-full flex flex-col text-white p-3">
                
                {/* BMI Calculator Section - 40% */}
                <div className="flex-[40] min-h-0 flex items-center">
                    <BMICalculator />
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-white/10 my-2 flex-shrink-0"></div>

                {/* Body Measurements Section - 60% */}
                <div className="flex-[60] min-h-0 overflow-hidden">
                    <BodyVisual />
                </div>
            </div>
        </div>
    );
};

export default RightPanel;