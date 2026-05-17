import React from 'react';

const SkillMatchBars = ({ data }) => {
  return (
    <div className="glass-card p-tight">
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Match Breakdown</h3>
      <div className="space-y-6">
        {data.map((item, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-gray-200">{item.name}</span>
              <span className="text-xs font-bold text-[#00F5FF]">{item.score}%</span>
            </div>
            <div className="h-2 w-full bg-gray-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#00F5FF] rounded-full transition-all duration-1000 accent-glow"
                style={{ width: `${item.score}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillMatchBars;
