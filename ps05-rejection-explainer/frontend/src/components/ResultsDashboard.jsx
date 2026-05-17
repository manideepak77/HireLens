import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const ResultsDashboard = ({ result }) => {
  return (
    <div className="space-y-8">
      {/* Why this happened section */}
      <div className="glass-card p-tight">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
          <Info className="w-4 h-4" /> Analysis Findings
        </h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Strengths */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> Strengths & Matches
            </h4>
            <ul className="space-y-3">
              {result.strengths?.map((str, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                  <span className="text-emerald-500 mt-1">•</span>
                  {str}
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-rose-500 uppercase tracking-wider flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5" /> Critical Gaps
            </h4>
            <ul className="space-y-3">
              {result.weaknesses?.map((weak, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                  <span className="text-rose-500 mt-1">⚠</span>
                  {weak}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bias Alert */}
      {result.bias_flag && (
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-orange-400 uppercase">Bias Detection Active</p>
            <p className="text-xs text-gray-400">Non-merit factors detected. Ensure final review accounts for objective matching criteria only.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDashboard;
