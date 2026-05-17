import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ResultsDashboard from './components/ResultsDashboard';
import SkillMatchBars from './components/SkillMatchBars';
import SkillChipSimulator from './components/SkillChipSimulator';
import { Zap, BarChart3 } from 'lucide-react';

function App() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const resetAnalysis = () => {
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#06080F]">
      {/* Navigation */}
      <nav className="border-b border-white/5 bg-[#06080F]/60 backdrop-blur-xl sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={resetAnalysis}>
            <div className="w-8 h-8 bg-gradient-to-br from-[#00F5FF] to-[#7C3AED] rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-[#00F5FF]/20 transition-shadow">
              <Zap className="w-5 h-5 text-[#06080F] fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              HireLens
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-200">Features</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Pricing</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Enterprise</a>
            <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#00F5FF]/10 to-[#7C3AED]/10 border border-[#00F5FF]/20 text-[#00F5FF] font-semibold hover:border-[#00F5FF]/40 hover:bg-[#00F5FF]/15 transition-all duration-300">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      {!analysisResult ? (
        <LandingPage
          setAnalysisResult={setAnalysisResult}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          setError={setError}
          error={error}
        />
      ) : (
        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* Results Header */}
          <div className="glass-card p-tight mb-8 flex flex-col md:flex-row items-center justify-between gap-8 accent-glow">
            <div className="flex items-center gap-6">
              <div className="relative">
                <svg className="w-20 h-20 transform -rotate-90">
                  <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-gray-800" />
                  <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" fill="transparent"
                    className={analysisResult.verdict === 'Accepted' ? 'text-emerald-500' : analysisResult.verdict === 'Borderline' ? 'text-orange-500' : 'text-rose-500'}
                    strokeDasharray={213.6}
                    strokeDashoffset={213.6 * (1 - analysisResult.match_score / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-white leading-none">{analysisResult.match_score}%</span>
                  <span className="text-[8px] font-bold text-gray-500 uppercase tracking-tighter">Match</span>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Analysis Complete</h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    analysisResult.verdict === 'Accepted' ? 'bg-emerald-500/20 text-emerald-400' :
                    analysisResult.verdict === 'Borderline' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-rose-500/20 text-rose-400'
                  }`}>
                    {analysisResult.verdict}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">Confidence Score: {analysisResult.confidence}%</span>
                </div>
              </div>
            </div>
            <button
              onClick={resetAnalysis}
              className="btn-secondary text-xs"
            >
              Analyze New Profile
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              <ResultsDashboard result={analysisResult} />
              <SkillMatchBars data={analysisResult.factors} />
            </div>
            <div className="lg:col-span-4 space-y-8">
              <SkillChipSimulator result={analysisResult} />
              <div className="glass-card p-tight">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Action Roadmap</h3>
                <div className="space-y-6">
                  {analysisResult.simulator_options?.map((opt, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-gray-800 flex-shrink-0 flex items-center justify-center text-xs font-bold text-[#00F5FF]">
                        {idx + 1}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-white">{opt.skill}</p>
                        <p className="text-xs text-gray-500 leading-relaxed">Focus on this area to see a +{opt.boost}% boost in match probability.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
