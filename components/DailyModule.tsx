import React, { useState } from 'react';
import { Day, Problem, AnkiCard } from '../types';
import { Quiz } from './Quiz';
import {
  ShieldCheck,
  Code,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Target,
  CircleDashed,
  Play,
  Lightbulb,
  Search,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  Eye,
  EyeOff,
  Bookmark,
  ChevronLeft,
  BookOpen,
  Quote,
  Command,
  FastForward,
  Scale,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Terminal,
  BookOpenCheck,
  Timer,
  Zap,
} from 'lucide-react';
import { MemorySimulation } from './MemorySimulation';
import { SystemsCore } from './SystemsCore';

const PulseStyles = () => (
  <style>{`
    @keyframes active-glow {
      0%, 100% { box-shadow: 0 0 20px rgba(79, 70, 229, 0.1), inset 0 0 0 1px rgba(79, 70, 229, 0.2); border-color: rgba(79, 70, 229, 0.3); }
      50% { box-shadow: 0 0 40px rgba(79, 70, 229, 0.3), inset 0 0 0 2px rgba(79, 70, 229, 0.5); border-color: rgba(79, 70, 229, 0.6); }
    }
    .active-mission-glow {
      animation: active-glow 3s infinite ease-in-out;
      border-width: 2px !important;
      z-index: 10;
    }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .animate-spin-slow { animation: spin 4s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  `}</style>
);

interface DailyModuleProps {
  day: Day;
  isCompleted: boolean;
  activeSubtask: number;
  onSubtaskChange: (idx: number) => void;
  activeMissionIndex: number;
  onMissionSelect: (idx: number) => void;
  completedProblems: string[];
  onToggleComplete: (probId: string) => void;
  onConcludeDay: () => void;
  onMCQScoreUpdate: (questionId: string, isCorrect: boolean) => void;
}

const Flashcard: React.FC<{ card: AnkiCard }> = ({ card }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <button
      onClick={() => setShowAnswer(!showAnswer)}
      className={`text-left w-full group relative bg-white border-2 rounded-[2.5rem] p-10 transition-all duration-500 hover:shadow-2xl ${showAnswer ? 'border-indigo-500/30 ring-4 ring-indigo-500/5' : 'border-slate-100 hover:border-slate-200'
        }`}
    >
      <div className="space-y-4">
        <div className="flex justify-between items-start gap-4">
          <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-snug">
            {card.question}
          </h4>
          <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-colors ${showAnswer ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-slate-50 text-slate-400 border-slate-100'
            }`}>
            {showAnswer ? 'Answer Revealed' : 'Tap to Reveal'}
          </span>
        </div>

        {showAnswer && (
          <div className="pt-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
            <p className="text-base text-slate-600 font-medium leading-relaxed">
              {card.answer}
            </p>
          </div>
        )}
      </div>
    </button>
  );
};

const Day0Manuscript: React.FC<{ day: Day }> = ({ day }) => {
  return (
    <div className="space-y-12">
      <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Code className="w-64 h-64 text-indigo-400" />
        </div>
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-indigo-500/20 rounded-xl border border-indigo-500/30">
            <ShieldCheck className="w-5 h-5 text-indigo-400" />
            <span className="text-xs font-black text-indigo-300 uppercase tracking-widest">Protocol 00: Initiation</span>
          </div>
          <h2 className="text-5xl font-black tracking-tighter uppercase leading-[0.9]">
            The Engineering
            <br />
            <span className="text-indigo-400">First Principles.</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
            {day.objective || "Engineering is not about memorizing code. It is about modeling reality within constraints. Master the patterns, and the code will follow."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {(day.logicalOverview || []).map((point, i) => (
          <div key={i} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-500 group">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-200 mb-6 group-hover:scale-110 transition-transform">
              <span className="text-xl font-black text-slate-300 group-hover:text-indigo-500 transition-colors">0{i + 1}</span>
            </div>
            <p className="text-lg font-bold text-slate-700 leading-relaxed">{point}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DailyModule: React.FC<DailyModuleProps> = ({
  day,
  isCompleted,
  activeSubtask,
  onSubtaskChange,
  activeMissionIndex,
  onMissionSelect,
  completedProblems,
  onToggleComplete,
  onConcludeDay,
  onMCQScoreUpdate,
}) => {
  const [expandedProblem, setExpandedProblem] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState<string | null>(null);

  const subtasks = [
    {
      title: day.day === 0 ? "Manuscript" : "Technical Briefing",
      time: "15 min",
      todo: day.day === 0 ? "Study the Knowledge Manuscript." : "Master the pattern logic and mental models.",
      content: (
        <div className="space-y-8 animate-in fade-in duration-500 pb-10">
          {day.day === 0 ? (
            <div className="max-w-6xl mx-auto">
              <Day0Manuscript day={day} />
            </div>
          ) : (
            <div className="space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-indigo-500/30" />
                      <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">Learning Objectives</p>
                    </div>
                    <div className="grid gap-4">
                      {(day.strategicObjectives || []).map((obj, i) => (
                        <div key={i} className="group p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:border-indigo-200 transition-all duration-300 flex items-start gap-5">
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Target className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-black text-slate-900 uppercase tracking-tight leading-none pt-1">Objective 0{i + 1}</p>
                            <p className="text-sm font-medium text-slate-500 leading-relaxed">{obj}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-slate-200" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Logical Overview</p>
                    </div>
                    <div className="space-y-4">
                      {(day.logicalOverview || []).map((point, i) => (
                        <div key={i} className="flex gap-6 p-7 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:border-indigo-100 hover:shadow-xl transition-all duration-500">
                          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0 group-hover:border-indigo-200 shadow-sm transition-all duration-500 group-hover:rotate-[360deg]">
                            <CheckCircle2 className="w-6 h-6 text-indigo-500" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-[9px] font-black text-indigo-600 uppercase tracking-widest leading-none">Directive {i + 1}</p>
                            <p className="text-base font-medium text-slate-600 leading-relaxed pt-1">{point}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* High-Impact Full-Width Intelligence Intelligence Briefing */}
              <div className="p-12 bg-slate-900 rounded-[4rem] space-y-10 shadow-2xl relative overflow-hidden group/intel">
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover/intel:scale-110 transition-transform duration-700">
                  <BrainCircuit className="w-48 h-48 text-indigo-400" />
                </div>
                <div className="flex items-center justify-between border-b border-indigo-500/20 pb-8 relative z-10">
                  <div className="flex items-center gap-5">
                    <ShieldCheck className="w-8 h-8 text-indigo-400" />
                    <h4 className="text-lg font-black text-indigo-400 uppercase tracking-[0.4em]">Interview Success Tips</h4>
                  </div>
                  <span className="text-[10px] font-black text-indigo-500/50 uppercase tracking-widest px-4 py-1 border border-indigo-500/20 rounded-full bg-indigo-500/5">Key Insights</span>
                </div>
                <div className="grid grid-cols-1 gap-8 relative z-10 w-full">
                  {(day.interviewTips || []).map((tip, i) => (
                    <div key={i} className="flex gap-10 items-center p-12 bg-white/5 border border-white/10 rounded-[4rem] hover:bg-white/10 transition-all group/tip hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10 w-full">
                      <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 group-hover/tip:bg-indigo-500 group-hover/tip:text-white transition-all">
                        <Quote className="w-8 h-8 opacity-50 group-hover/tip:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-2xl text-indigo-100/90 leading-relaxed font-bold italic tracking-tight flex-1">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ),
    },
    {
      title: day.day === 0 ? "Memory Visualizer" : "Core Patterns",
      time: "15 min",
      todo: day.day === 0 ? "Visualize memory growth curves." : "Reconstruct the pattern's boilerplate from memory.",
      content: (
        <div className="space-y-6 animate-in fade-in duration-500 pb-10">
          {day.day === 0 ? (
            <MemorySimulation />
          ) : (
            <div className="space-y-6">
              <SystemsCore template={day.templateSnippet || ''} />
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-200 flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center shrink-0 shadow-lg">
                  <Terminal className="w-6 h-6 text-indigo-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Procedural Recall</p>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">
                    Attempt to type the boilerplate from memory. This strengthens the "neural lock" for interview performance.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Practical Application",
      time: "60 min",
      todo: "Apply the topic in real-world engineering scenarios.",
      content: (
        <div className="grid grid-cols-1 gap-5 animate-in fade-in duration-500 pb-10">
          {day.day !== 0 ? (
            day.problems.map((prob, problemIdx) => {
              const isExpanded = expandedProblem === prob.id;
              return (
                <div
                  key={prob.id}
                  className={`overflow-hidden transition-all duration-500 bg-white border border-slate-200 rounded-[3rem] shadow-sm relative group ${isExpanded ? 'ring-4 ring-indigo-500/10 border-indigo-200' : 'hover:border-indigo-300'
                    } ${activeMissionIndex === problemIdx ? 'active-mission-glow' : ''}`}
                >
                  {activeMissionIndex === problemIdx && (
                    <div className="absolute top-0 right-0 p-6 opacity-5 flex flex-col items-end gap-1">
                      <Target className="w-20 h-20 text-indigo-600" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Active Task</span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 p-3 px-10 bg-slate-50/50 border-b border-slate-100">
                    {completedProblems.includes(prob.id) ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Problem Solved</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <CircleDashed className="w-4 h-4 text-slate-300 animate-spin-slow" />
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Status Pending</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setExpandedProblem(isExpanded ? null : prob.id);
                      onMissionSelect(problemIdx);
                    }}
                    className="w-full px-10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-8 group"
                  >
                    <div className="flex items-center gap-8">
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg ${prob.difficulty === 'Easy'
                          ? 'bg-emerald-500 shadow-emerald-500/20'
                          : prob.difficulty === 'Medium'
                            ? 'bg-amber-500 shadow-amber-500/20'
                            : 'bg-rose-500 shadow-rose-500/20'
                          } transition-transform group-hover:scale-110 duration-500`}
                      >
                        <Code className="w-8 h-8" />
                      </div>
                      <div className="space-y-2 text-left">
                        <h4 className="text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">{prob.name}</h4>
                        <div className="flex items-center gap-4">
                          <span
                            className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${prob.difficulty === 'Easy'
                              ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                              : prob.difficulty === 'Medium'
                                ? 'bg-amber-50 text-amber-600 border-amber-100'
                                : 'bg-rose-50 text-rose-600 border-rose-100'
                              }`}
                          >
                            {prob.difficulty} Level
                          </span>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">Problem 0{problemIdx + 1}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      {completedProblems.includes(prob.id) && (
                        <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100">
                          <ShieldCheck className="w-6 h-6 text-emerald-500" />
                        </div>
                      )}
                      <div
                        className={`w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center transition-all duration-500 ${isExpanded ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 group-hover:border-indigo-200'
                          }`}
                      >
                        <ChevronDown className={`w-6 h-6 transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`} />
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-10 pb-12 pt-6 border-t border-slate-50 animate-in slide-in-from-top-4 duration-500 space-y-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-12 space-y-6">
                          <div className="flex items-center gap-3">
                            <Eye className="w-4 h-4 text-indigo-500" />
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Problem Description</p>
                          </div>
                          <div className="text-lg font-bold text-slate-600 leading-relaxed bg-slate-50/50 p-10 rounded-[2.5rem] border border-slate-100 shadow-inner italic">
                            "{prob.description}"
                          </div>
                        </div>

                        <div className="lg:col-span-5 space-y-8">
                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <ExternalLink className="w-4 h-4 text-slate-400" />
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Platform Link</p>
                            </div>
                            <a
                              href={prob.link || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link flex items-center justify-between p-8 bg-slate-900 rounded-[2.5rem] shadow-xl hover:bg-slate-800 transition-all"
                            >
                              <span className="text-sm font-black text-white uppercase tracking-widest">Open LeetCode Problem</span>
                              <ArrowRight className="w-5 h-5 text-indigo-400 group-hover/link:translate-x-2 transition-transform" />
                            </a>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-4">
                            <button
                              onClick={() => onToggleComplete(prob.id)}
                              className={`flex-1 flex items-center justify-center gap-4 py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-widest transition-all ${completedProblems.includes(prob.id)
                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-2xl shadow-indigo-600/20'
                                }`}
                            >
                              <Target className="w-5 h-5" /> {completedProblems.includes(prob.id) ? 'Problem Solved' : 'Solve Problem'}
                            </button>
                            <button
                              onClick={() => setShowSolution(showSolution === prob.id ? null : prob.id)}
                              className={`flex-1 flex items-center justify-center gap-4 py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-widest transition-all border ${showSolution === prob.id ? 'bg-slate-100 border-slate-200 text-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                              <Zap className="w-5 h-5" /> {showSolution === prob.id ? 'Hide Solution' : 'View Solution'}
                            </button>
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          {showSolution === prob.id ? (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <Terminal className="w-4 h-4 text-indigo-500" />
                                  <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Solution Code</p>
                                </div>
                                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Hidden Content</span>
                              </div>
                              <div className="relative group/code">
                                <div className="absolute inset-0 bg-indigo-500/5 blur-3xl rounded-full opacity-0 group-hover/code:opacity-100 transition-opacity" />
                                <pre className="relative z-10 bg-slate-900 p-10 rounded-[2.5rem] text-sm text-indigo-100 overflow-x-auto font-mono leading-relaxed shadow-2xl border border-indigo-500/20 scrollbar-thin scrollbar-thumb-indigo-500/20 max-h-[400px]">
                                  <code>{prob.solution || '# Solution code unavailable.\n# Please solve manually first.'}</code>
                                </pre>
                              </div>
                            </div>
                          ) : (
                            <div className="h-full min-h-[200px] flex flex-col items-center justify-center text-center p-10 bg-slate-50 border border-dashed border-slate-200 rounded-[2.5rem] opacity-60">
                              <ShieldAlert className="w-12 h-12 text-slate-300 mb-4" />
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Solution Locked</p>
                              <p className="text-[10px] text-slate-300 font-bold mt-1 max-w-[160px]">Attempt the problem manually before viewing the solution.</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
              <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-400 font-bold uppercase tracking-widest italic">Live Fire missions locked for this level.</p>
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Concept Mastery",
      time: "30 min",
      todo: "Test your mental recall. Spaced repetition phase.",
      content: (
        <div className="space-y-6 animate-in fade-in duration-500 pt-5">
          <div className="p-10 bg-slate-900 rounded-[3.5rem] shadow-2xl flex items-center gap-10">
            <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center shrink-0 shadow-2xl shadow-indigo-600/40">
              <BrainCircuit className="w-12 h-12 text-white" />
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-black text-white uppercase tracking-tighter">Anki Mastery Deck</h4>
              <p className="text-sm text-slate-400 font-medium max-w-md leading-relaxed">
                Spaced Repetition Review. Can you explain the logic without looking at code? Flashcards are now clear of diagnostics.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 pb-10">
            {(day.ankiQuestions || []).map((card, i) => (
              <Flashcard key={i} card={card} />
            ))}
            {(!day.ankiQuestions || day.ankiQuestions.length === 0) && (
              <div className="md:col-span-2 text-center py-20 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                <p className="text-slate-400 font-bold uppercase tracking-widest italic">No flashcards available for this protocol level.</p>
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      title: "Knowledge Assessment",
      time: "15 min",
      todo: "Test logical understanding through diagnostic interrogation.",
      content: (
        <div className="space-y-6 animate-in fade-in duration-500">
          {day.mcqs && day.mcqs.length > 0 ? (
            <Quiz questions={day.mcqs} onComplete={() => onSubtaskChange(4)} onScoreUpdate={onMCQScoreUpdate} />
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
              <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-400 font-bold uppercase tracking-widest italic">No diagnostic data available for this sector.</p>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <PulseStyles />
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
        {subtasks.map((st, idx) => (
          <button
            key={idx}
            onClick={() => onSubtaskChange(idx)}
            className={`flex-1 min-w-[140px] flex flex-col items-start gap-2 p-5 rounded-[2rem] border-2 transition-all duration-500 relative overflow-hidden group ${activeSubtask === idx ? 'bg-slate-900 border-slate-900 text-white shadow-2xl scale-[1.02] z-10' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
              }`}
          >
            {activeSubtask === idx && (
              <div className="absolute top-0 right-0 p-3 opacity-20">
                <Target className="w-12 h-12 -mr-4 -mt-4 text-indigo-400" />
              </div>
            )}
            <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">Phase 0{idx + 1}</span>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-black uppercase tracking-tight ${activeSubtask === idx ? 'text-white' : 'text-slate-900'}`}>{st.title}</span>
              {activeSubtask > idx && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-[4rem] p-10 lg:p-16 shadow-sm min-h-[700px] flex flex-col justify-between overflow-hidden relative group/container">
        {/* Subtle Background Pattern */}
        <div
          className="absolute inset-0 opacity-[0.01] pointer-events-none group-hover/container:opacity-[0.02] transition-opacity duration-1000"
          style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between mb-16 gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full">
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Active Step</span>
              </div>
              <h3 className="text-4xl lg:text-5xl font-black text-slate-900 flex items-center gap-5 uppercase tracking-tighter leading-none">
                <span className="w-14 h-14 rounded-3xl bg-slate-900 text-white text-xl flex items-center justify-center shadow-2xl">0{activeSubtask + 1}</span>
                {subtasks[activeSubtask].title}
              </h3>
              <p className="text-lg font-bold text-slate-400 flex items-center gap-4 italic max-w-2xl">
                <ArrowRight className="w-6 h-6 text-indigo-500 shrink-0" />
                {subtasks[activeSubtask].todo}
              </p>
            </div>
            <div className="px-8 py-4 bg-slate-50 rounded-3xl border border-slate-200 flex items-center gap-4 shadow-sm self-start">
              <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-sm">
                <Timer className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Time Allocation</span>
                <span className="text-sm font-black text-slate-900 uppercase tracking-widest">{subtasks[activeSubtask].time}</span>
              </div>
            </div>
          </div>

          <div className="py-4">{subtasks[activeSubtask].content}</div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-slate-100 pt-12 relative z-10">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
            {isCompleted ? (
              <span className="text-emerald-00 flex items-center gap-2 bg-emerald-50 px-5 py-3 rounded-2xl border border-emerald-100">
                <ShieldCheck className="w-5 h-5" /> Module Complete
              </span>
            ) : (
              <span className="flex items-center gap-3 px-5 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                <Play className="w-4 h-4 text-indigo-500 fill-indigo-500" /> Phase {activeSubtask + 1} of 5 Active
              </span>
            )}
          </div>

          <div className="flex gap-5">
            {activeSubtask < subtasks.length - 1 ? (
              <button
                onClick={() => onSubtaskChange(activeSubtask + 1)}
                className="flex items-center gap-4 px-12 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest shadow-2xl transition-all"
              >
                Advance Phase <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onConcludeDay}
                className={`flex items-center gap-4 px-14 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${isCompleted ? 'bg-emerald-600 text-white shadow-xl hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl shadow-indigo-600/40'
                  }`}
              >
                {isCompleted ? 'Module Completed - Next Day' : 'Conclude Module'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
