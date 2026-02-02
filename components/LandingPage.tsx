import React, { useEffect, useState } from 'react';
import {
  Trophy,
  Terminal,
  Activity,
  Map as MapIcon,
  Shield,
  Cpu,
  Zap,
  ArrowRight
} from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden font-sans selection:bg-indigo-500/30">
      {/* Dynamic Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f46e5_1px,transparent_1px),linear-gradient(to_bottom,#4f46e5_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-[128px] animate-pulse delay-1000" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-16 min-h-screen flex flex-col justify-center">

        {/* Header Badge */}
        <div className={`flex justify-center mb-8 transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-indigo-500/30 text-indigo-400 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            System Online v2.4.0
          </div>
        </div>

        {/* Hero Text */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <h1 className={`text-5xl md:text-7xl font-black tracking-tight text-white mb-4 transition-all duration-1000 delay-100 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Algorithms</span>
            <br />
            <span className="text-slate-500">Accelerate Your Career.</span>
          </h1>

          <p className={`text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-200 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            DSA AURA provides a structured, high-intensity curriculum designed to help you prepare for top-tier technical interviews. A 31-day roadmap to technical excellence.
          </p>

          {/* CTA Button */}
          <div className={`pt-8 transition-all duration-1000 delay-300 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <button
              onClick={onEnter}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg tracking-wide transition-all shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] hover:shadow-[0_0_60px_-15px_rgba(79,70,229,0.6)] hover:scale-105"
            >
              <span>Enter Platform</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 rounded-2xl ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
            </button>
            <p className="mt-4 text-xs text-slate-500 uppercase tracking-widest font-semibold">
              Authorized Personnel Only
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className={`mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-500 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <FeatureCard
            icon={<Trophy className="w-6 h-6 text-indigo-400" />}
            title="31-Day Curriculum"
            description="A curated learning path. From Big O to Dynamic Programming, every day is designed to help you prepare for complex technical assessments."
            delay={0}
          />
          <FeatureCard
            icon={<Zap className="w-6 h-6 text-violet-400" />}
            title="Focus Timer"
            description="Integrated deep work sessions. Built-in timers designed for focused preparation and deliberate practice."
            delay={100}
          />
          <FeatureCard
            icon={<MapIcon className="w-6 h-6 text-cyan-400" />}
            title="Progress Roadmap"
            description="Visualize your learning journey. Monitor your development through a structured hierarchy of engineering topics."
            delay={200}
          />
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) => (
  <div
    className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl backdrop-blur-sm hover:border-indigo-500/50 hover:bg-slate-800/60 transition-all duration-500 group"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 border border-slate-800 shadow-xl">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-200 mb-2">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm font-medium">
      {description}
    </p>
  </div>
);
