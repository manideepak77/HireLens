import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';

const SkillChipSimulator = ({ result }) => {
  const [activeChips, setActiveChips] = useState([]);
  
  const options = result.simulator_options || [
    { skill: "AWS Certified", boost: 8 },
    { skill: "Docker/K8s", boost: 12 },
    { skill: "CI/CD Pipeline", boost: 7 },
    { skill: "Terraform", boost: 10 }
  ];

  const toggleChip = (idx) => {
    if (activeChips.includes(idx)) {
      setActiveChips(activeChips.filter(i => i !== idx));
    } else {
      setActiveChips([...activeChips, idx]);
    }
  };

  const totalBoost = activeChips.reduce((acc, idx) => acc + options[idx].boost, 0);
  const projectedScore = Math.min(100, result.match_score + totalBoost);

  return (
    <div className="glass-card p-tight border-[#00F5FF]/30 accent-glow">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Improvement Simulator</h3>
          <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">Simulate skill additions</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-[#00F5FF]">{projectedScore}%</div>
          <div className="text-[8px] text-gray-500 font-bold uppercase tracking-tighter">Projected Score</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => toggleChip(idx)}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all flex items-center gap-1.5
              ${activeChips.includes(idx) 
                ? 'bg-[#00F5FF] text-[#0B0F1A] border-[#00F5FF]' 
                : 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-500'
              } border`}
          >
            {activeChips.includes(idx) ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
            {opt.skill}
          </button>
        ))}
      </div>

      <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="flex-1 space-y-2">
            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${projectedScore}%` }}
              ></div>
            </div>
            <p className="text-[9px] font-bold text-gray-500 uppercase flex justify-between">
              <span>Current: {result.match_score}%</span>
              <span className="text-emerald-400">Improvement: +{totalBoost}%</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillChipSimulator;
