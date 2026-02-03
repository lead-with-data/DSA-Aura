
import React from 'react';
import {
  Shield,
  Sword,
  Map,
  Target,
  Zap,
  Trophy,
  Code,
  Brain,
  Network,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const CurriculumRoadmap: React.FC<{ onBack: () => void; onNavigate: (day: number) => void }> = ({ onBack, onNavigate }) => {
  const phases = [
    {
      id: "P1",
      title: "Linear Data Structures",
      days: "1-7",
      startDay: 1,
      icon: <Target className="w-6 h-6" />,
      skills: ["Array intuition", "HashMap optimization", "Sliding Windows", "Two Pointers", "Monotonic Stacks"],
      description: "Build the 'O(1) space' instinct. These patterns solve ~40% of all interview questions."
    },
    {
      id: "P2",
      title: "Non-Linear Data Structures",
      days: "8-14",
      startDay: 8,
      icon: <Network className="w-6 h-6" />,
      skills: ["DFS/BFS", "Tree DP", "Backtracking", "Pointer Surgery", "Heap Management"],
      description: "Master recursive thinking and hierarchical data navigation. Crucial for Google/Meta rounds."
    },
    {
      id: "P3",
      title: "Advanced Algorithms",
      days: "15-21",
      startDay: 15,
      icon: <Sword className="w-6 h-6" />,
      skills: ["Graph Theory", "Shortest Path (Dijkstra)", "Union-Find", "Complex Dynamic Programming"],
      description: "Master the most advanced data structures. This separates the top 10% from the rest."
    },
    {
      id: "P4",
      title: "Specialized Techniques",
      days: "22-28",
      startDay: 22,
      icon: <Zap className="w-6 h-6" />,
      skills: ["Combinatorics", "Modular Math", "Number Theory", "Greedy Proofs", "Bit Manipulation"],
      description: "Switch from Interview prep to Competitive Programming techniques. Build mathematical maturity."
    },
    {
      id: "P5",
      title: "Interview Simulation",
      days: "29-30",
      startDay: 29,
      icon: <Trophy className="w-6 h-6" />,
      skills: ["Mock Interviews", "Timed Competitive Rounds", "Problem Decomposition Speed"],
      description: "Synthesize all knowledge into calm, effortless execution under high-stakes pressure."
    }
  ];

  return (
    <div className="space-y-16 py-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-3 px-6 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600">
          <Map className="w-4 h-4" />
          <span className="text-[11px] font-black uppercase tracking-widest">Curriculum Roadmap</span>
        </div>
        <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">THE 30-DAY ENGINEERING TRANSFORMATION</h2>
        <p className="text-lg text-slate-500 font-medium leading-relaxed">
          From struggling with Mediums to solving Hards by intuition. This roadmap isn't about memorizing problems—it's about building a <span className="text-indigo-600 font-bold italic">problem-solving engine</span> in your mind.
        </p>
      </div>

      {/* Grid of Phases */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {phases.map((phase) => (
          <button
            key={phase.id}
            onClick={() => onNavigate(phase.startDay)}
            className="relative bg-white border border-slate-200 rounded-[3rem] p-10 shadow-sm hover:shadow-2xl transition-all duration-500 group overflow-hidden text-left w-full"
          >
            <div className="absolute -top-6 -right-6 p-12 opacity-[0.03] group-hover:scale-110 transition-transform pointer-events-none">
              {phase.icon}
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">{phase.id} // Days {phase.days}</span>
                <div className="p-3 bg-slate-900 rounded-2xl text-white">
                  {phase.icon}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{phase.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{phase.description}</p>
              </div>

              <div className="space-y-3 pt-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Key Skills</p>
                <div className="flex flex-wrap gap-2">
                  {phase.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}

        {/* Post-Protocol Card */}
        <div className="lg:col-span-1 bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden flex flex-col justify-center border-4 border-indigo-500/20">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Sparkles className="w-20 h-20" />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-indigo-400">Learning Outcomes</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 items-start">
              <Shield className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-sm font-bold text-indigo-100">Pass FAANG screens with confidence.</p>
            </li>
            <li className="flex gap-3 items-start">
              <Code className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-sm font-bold text-indigo-100">Solve 80% of LC Mediums in &lt; 25 mins.</p>
            </li>
            <li className="flex gap-3 items-start">
              <Brain className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-sm font-bold text-indigo-100">Automatic decomposition of any new problem.</p>
            </li>
          </ul>
        </div>
      </div>

      {/* Narrative Section */}
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="bg-indigo-600 rounded-[4rem] p-16 text-white text-center space-y-8 shadow-2xl shadow-indigo-600/20">
          <h3 className="text-3xl font-black uppercase tracking-tighter">Day 31: How you will see yourself</h3>
          <p className="text-lg text-indigo-100 font-medium leading-relaxed opacity-90">
            "By the end of this course, you won't just 'know' DSA. You will have developed <span className="italic">algorithmic intuition</span>.
            When you see a problem, your mind will automatically flicker through patterns: 'This is sliding window + hashmap', 'This is topological sort with a greedy twist'.
            You will solve problems not by recall, but by <span className="underline decoration-indigo-300 underline-offset-4">reconstruction</span>."
          </p>
          <div className="flex items-center justify-center gap-10 pt-4">
            <div className="text-center">
              <p className="text-3xl font-black">1400+</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-indigo-200">CF Rating Potential</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-black">95%</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-indigo-200">Interview Confidence</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-black">O(N)</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-indigo-200">Complexity Mastery</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-[2rem] text-sm font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
          >
            Start Learning <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
