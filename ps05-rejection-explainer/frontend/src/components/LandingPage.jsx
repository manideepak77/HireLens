import React from 'react';
import { ShieldCheck, Zap, BarChart3, Users, Sparkles, Target, TrendingUp, ArrowRight, CheckCircle2, Star, Globe, FileSearch } from 'lucide-react';
import UploadSection from './UploadSection';

const stats = [
  { value: '50K+', label: 'Resumes Analyzed', icon: FileSearch },
  { value: '92%', label: 'Accuracy Rate', icon: Target },
  { value: '3.2x', label: 'More Interviews', icon: TrendingUp },
];

const features = [
  {
    icon: ShieldCheck,
    title: 'ATS Match Score',
    desc: 'Get an instant compatibility score showing exactly how well your resume matches the job requirements.',
    color: '#10B981',
  },
  {
    icon: BarChart3,
    title: 'Skill Gap Detection',
    desc: 'Identify missing keywords and skills that ATS systems are scanning for in real-time.',
    color: '#00F5FF',
  },
  {
    icon: Sparkles,
    title: 'AI Suggestions',
    desc: 'Receive personalized, actionable recommendations to boost your resume past ATS filters.',
    color: '#7C3AED',
  },
];

const trustedLogos = ['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix'];

const LandingPage = ({ setAnalysisResult, isLoading, setIsLoading, setError, error }) => {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="grid-pattern" />

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${15 + i * 15}%`,
              bottom: '0',
              animation: `particle-float ${8 + i * 2}s linear infinite ${i * 1.5}s`,
            }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left: Copy */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00F5FF]/8 border border-[#00F5FF]/15 text-[#00F5FF] text-xs font-bold uppercase tracking-[0.15em]">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered ATS Analysis
              </span>
            </div>

            {/* Headline */}
            <div className="animate-fade-up-delay-1">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Stop Getting{' '}
                <span className="gradient-text-glow">Rejected</span>
                <br />
                by ATS Systems
              </h1>
            </div>

            {/* Subheadline */}
            <div className="animate-fade-up-delay-2">
              <p className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed">
                Upload your resume, paste a job description, and let our AI reveal exactly why you're being filtered out — with a clear roadmap to get approved.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="animate-fade-up-delay-3 flex flex-wrap gap-3">
              {[
                { icon: CheckCircle2, text: 'Instant Analysis' },
                { icon: CheckCircle2, text: 'Skill Gap Report' },
                { icon: CheckCircle2, text: 'Actionable Fixes' },
              ].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/8 border border-emerald-500/15 text-emerald-400 text-xs font-semibold">
                  <item.icon className="w-3.5 h-3.5" />
                  {item.text}
                </span>
              ))}
            </div>

            {/* Upload Section */}
            <div className="animate-fade-up-delay-4">
              <UploadSection
                setAnalysisResult={setAnalysisResult}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                setError={setError}
                error={error}
              />
            </div>
          </div>

          {/* Right: Visual */}
          <div className="hidden lg:block animate-slide-in-right">
            <div className="mockup-container">
              <div className="mockup-card p-6">
                {/* Fake Dashboard Preview */}
                <div className="space-y-5">
                  {/* Top bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <span className="text-[10px] text-gray-600 font-mono">hirelens.ai/dashboard</span>
                  </div>

                  {/* Score Ring */}
                  <div className="flex items-center gap-6 p-4 rounded-xl bg-[#06080F]/60 border border-white/5">
                    <div className="relative">
                      <svg className="w-20 h-20 transform -rotate-90">
                        <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="5" fill="transparent" className="text-gray-800" />
                        <circle cx="40" cy="40" r="34" stroke="url(#scoreGrad)" strokeWidth="5" fill="transparent"
                          strokeDasharray="213.6"
                          strokeDashoffset="42.72"
                          strokeLinecap="round"
                        />
                        <defs>
                          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00F5FF" />
                            <stop offset="100%" stopColor="#7C3AED" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-xl font-bold text-white">80%</span>
                        <span className="text-[8px] font-bold text-gray-500 uppercase">Match</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Software Engineer</p>
                      <p className="text-xs text-gray-500 mt-0.5">Google • Mountain View, CA</p>
                      <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400">
                        Strong Match
                      </span>
                    </div>
                  </div>

                  {/* Skill Bars */}
                  <div className="space-y-3">
                    {[
                      { name: 'Python', pct: 95, color: '#10B981' },
                      { name: 'System Design', pct: 72, color: '#00F5FF' },
                      { name: 'AWS', pct: 45, color: '#F59E0B' },
                      { name: 'Kubernetes', pct: 20, color: '#EF4444' },
                    ].map((skill, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-300 font-medium">{skill.name}</span>
                          <span className="text-gray-500">{skill.pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000"
                            style={{
                              width: `${skill.pct}%`,
                              background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                              animation: `fade-in 0.5s ease-out ${0.8 + i * 0.15}s forwards`,
                              opacity: 0,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Suggestion */}
                  <div className="p-3 rounded-lg bg-violet-500/8 border border-violet-500/15">
                    <p className="text-xs text-violet-300 font-semibold flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      Add "Kubernetes" and "CI/CD" to increase match by +18%
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <div className="absolute -left-8 top-1/4 floating-badge flex items-center gap-2" style={{ animation: 'float 5s ease-in-out infinite' }}>
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-emerald-400">ATS Passed</span>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute -right-4 bottom-1/4 floating-badge flex items-center gap-2" style={{ animation: 'float-delayed 6s ease-in-out infinite 1s' }}>
                <Star className="w-3 h-3 text-amber-400" />
                <span className="text-amber-400">+23% Match</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="relative border-y border-white/5 bg-[#06080F]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-4 justify-center md:justify-start group">
              <div className="w-12 h-12 rounded-xl bg-[#00F5FF]/8 border border-[#00F5FF]/10 flex items-center justify-center group-hover:border-[#00F5FF]/30 transition-colors">
                <stat.icon className="w-5 h-5 text-[#00F5FF]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/8 border border-violet-500/15 text-violet-400 text-xs font-bold uppercase tracking-wider mb-6">
              <Target className="w-3.5 h-3.5" />
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Everything You Need to{' '}
              <span className="gradient-text">Beat the ATS</span>
            </h2>
            <p className="text-gray-400 mt-4 text-lg leading-relaxed">
              Our AI engine breaks down your resume and compares it against real ATS algorithms to give you an unfair advantage.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div key={i} className="glass-card-hover p-8 group cursor-default">
                <div className="feature-icon mb-6">
                  <feat.icon className="w-6 h-6" style={{ color: feat.color }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{feat.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feat.desc}</p>
                <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-[#00F5FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-24 relative border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Three Steps to{' '}
              <span className="gradient-text">Your Dream Job</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload Resume', desc: 'Drop your PDF or DOCX resume into the analyzer.', icon: '📄' },
              { step: '02', title: 'Paste Job Description', desc: 'Add the job listing you want to apply for.', icon: '📋' },
              { step: '03', title: 'Get Your Roadmap', desc: 'Receive a detailed analysis with exact fixes.', icon: '🚀' },
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                {/* Connector Line */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-white/10 to-transparent" />
                )}
                <div className="w-20 h-20 rounded-2xl bg-[#0D1117] border border-white/8 flex items-center justify-center mx-auto mb-5 text-3xl group-hover:border-[#00F5FF]/20 transition-colors duration-300">
                  {item.icon}
                </div>
                <span className="text-xs font-bold text-[#00F5FF]/60 uppercase tracking-widest">Step {item.step}</span>
                <h3 className="text-lg font-bold text-white mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="glass-card p-12 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/5 to-[#7C3AED]/5" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Ready to Land More Interviews?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                Join thousands of job seekers who improved their ATS match scores and got past the automated filters.
              </p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="btn-primary text-base mx-auto"
              >
                <Zap className="w-5 h-5" />
                Analyze Your Resume Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-[#00F5FF] to-[#7C3AED] rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#06080F] fill-current" />
            </div>
            <span className="text-sm font-bold text-white">HireLens</span>
          </div>
          <p className="text-xs text-gray-600">
            © 2026 Team Byte Busters
          </p>
          <div className="flex gap-6 text-xs text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default LandingPage;
