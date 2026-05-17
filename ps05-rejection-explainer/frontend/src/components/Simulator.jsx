import React, { useState, useEffect } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';

const Simulator = ({ result, onReset }) => {
  // Local state for simulator
  const [factors, setFactors] = useState([]);
  const [simulatedScore, setSimulatedScore] = useState(0);

  useEffect(() => {
    if (result && result.factors) {
      setFactors(result.factors.map(f => ({ ...f })));
      setSimulatedScore(result.match_score);
    }
  }, [result]);

  const handleSliderChange = (idx, newValue) => {
    const newFactors = [...factors];
    newFactors[idx].score = parseInt(newValue, 10);
    setFactors(newFactors);

    // Calculate new overall score (simple average for simulation)
    const total = newFactors.reduce((acc, curr) => acc + curr.score, 0);
    const avg = Math.round(total / newFactors.length);
    setSimulatedScore(avg);
  };

  const scoreDiff = simulatedScore - (result?.match_score || 0);

  return (
    <div className="glass-panel p-8 mt-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-green/10 rounded-lg">
            <Sliders className="w-6 h-6 text-brand-green" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Before vs After Simulator</h3>
            <p className="text-sm text-gray-400">Tweak your skills to see how it affects your score</p>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="text-3xl font-bold text-white flex items-center gap-2">
            {simulatedScore}
            {scoreDiff !== 0 && (
              <span className={`text-sm ${scoreDiff > 0 ? 'text-brand-green' : 'text-brand-red'}`}>
                {scoreDiff > 0 ? '+' : ''}{scoreDiff}
              </span>
            )}
          </div>
          <div className="text-xs text-gray-500 uppercase">Simulated Match</div>
        </div>
      </div>

      <div className="space-y-6">
        {factors.map((factor, idx) => (
          <div key={idx}>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-300 font-medium">{factor.name}</span>
              <span className="text-brand-green font-bold">{factor.score}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={factor.score}
              onChange={(e) => handleSliderChange(idx, e.target.value)}
              className="w-full h-2 bg-dark-900 rounded-lg appearance-none cursor-pointer accent-brand-green"
            />
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <button 
          onClick={onReset}
          className="flex-1 py-3 bg-dark-900 hover:bg-dark-800 text-gray-300 font-semibold rounded-xl transition-all border border-gray-700 flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Start Over
        </button>
      </div>

    </div>
  );
};

export default Simulator;
