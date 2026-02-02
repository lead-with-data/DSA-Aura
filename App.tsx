
import React, { useState, useEffect, useMemo } from 'react';
import { CURRICULUM } from './constants';
import { api } from './lib/api';
import { LandingPage } from './components/LandingPage';
import { TodayMission } from './components/TodayMission';
import { RitualTimer } from './components/RitualTimer';
import { StrategyRoadmap } from './components/StrategyRoadmap';
import { PerformanceDashboard } from './components/PerformanceDashboard';
import { Auth } from './components/Auth';
import { AdminDashboard } from './components/AdminDashboard';
import { Progress, User } from './types';
import {
  Trophy,
  LayoutGrid,
  Map as MapIcon,
  Activity,
  LogOut,
  ChevronLeft,
  ChevronRight,
  User as UserIcon,
  Flame,
  ShieldCheck,
  RotateCcw,
  Shield
} from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showLanding, setShowLanding] = useState(true);
  const [progress, setProgress] = useState<Progress>({
    startDate: null,
    completedDays: [],
    completedProblems: [],
    checklist: [],
    totalCodedMinutes: 0,
    totalOvertimeMinutes: 0,
    totalSkips: 0,
    currentStreak: 0,
    lastActivityDate: null,
    mcqScores: {}
  });

  const [activeMissionIndex, setActiveMissionIndex] = useState(0);
  const [timerStageIndex, setTimerStageIndex] = useState(0);

  // Load user from local storage
  useEffect(() => {
    const savedUser = localStorage.getItem('aura_protocol_active_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setShowLanding(false);
    }
  }, []);

  const updateStreak = () => {
    setProgress(prev => {
      const today = new Date();
      const todayISO = today.toISOString().split('T')[0];

      if (prev.lastActivityDate === todayISO) return prev;

      let newStreak = prev.currentStreak;
      if (!prev.lastActivityDate) {
        newStreak = 1;
      } else {
        const last = new Date(prev.lastActivityDate);
        const diffTime = Math.abs(today.getTime() - last.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
      }

      return {
        ...prev,
        currentStreak: newStreak,
        lastActivityDate: todayISO
      };
    });
  };

  const [viewingDay, setViewingDay] = useState<number | null>(null);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  // Load user-specific progress when current user changes
  useEffect(() => {
    const syncProgress = async () => {
      const token = localStorage.getItem('aura_protocol_token');
      if (currentUser && token) {
        try {
          const dbProgress = await api.getProgress(token);
          if (dbProgress) {
            setProgress(dbProgress);
            return;
          }
        } catch (err) {
          console.error("Failed to sync from DB", err);
        }

        // Fallback to local storage if DB fetch fails or is empty
        const saved = localStorage.getItem(`aura_progress_${currentUser.id}`);
        if (saved) {
          setProgress(JSON.parse(saved));
        } else {
          // Initialize new progress if nothing exists
          setProgress({
            startDate: null,
            completedDays: [],
            completedProblems: [],
            checklist: [],
            totalCodedMinutes: 0,
            totalOvertimeMinutes: 0,
            totalSkips: 0,
            currentStreak: 0,
            lastActivityDate: null,
            mcqScores: {}
          });
        }
      }
    };

    if (currentUser) {
      localStorage.setItem('aura_protocol_active_user', JSON.stringify(currentUser));
      syncProgress();
    } else {
      localStorage.removeItem('aura_protocol_active_user');
    }
  }, [currentUser]);

  // Save progress whenever it changes
  useEffect(() => {
    const backupProgress = async () => {
      const token = localStorage.getItem('aura_protocol_token');
      if (currentUser) {
        // Always save to local storage as a quick cache/backup
        localStorage.setItem(`aura_progress_${currentUser.id}`, JSON.stringify(progress));

        // Sync to cloud if token exists
        if (token) {
          try {
            await api.saveProgress(token, progress);
          } catch (err) {
            console.warn("Cloud sync failed, operational data remains in local cache.");
          }
        }
      }
    };

    backupProgress();
  }, [progress, currentUser]);

  const currentDayInProtocol = useMemo(() => {
    if (!progress.startDate) return 0;
    const start = new Date(progress.startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);
    const diffTime = today.getTime() - start.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, Math.min(30, diffDays));
  }, [progress.startDate]);

  const activeDayNumber = viewingDay !== null ? viewingDay : currentDayInProtocol;
  const activeDayData = CURRICULUM.find(d => d.day === activeDayNumber) || CURRICULUM[0];

  // Dynamic SEO Title Sync
  useEffect(() => {
    if (showAdmin) {
      document.title = "Admin Dashboard | DSA AURA";
    } else if (activeDayData && !showDashboard && !showRoadmap) {
      document.title = `Day ${activeDayNumber}: ${activeDayData.topic} | DSA AURA`;
    } else if (showDashboard) {
      document.title = "Performance Dashboard | DSA AURA";
    } else if (showRoadmap) {
      document.title = "Roadmap | DSA AURA";
    } else {
      document.title = "DSA AURA";
    }
  }, [activeDayNumber, activeDayData, showDashboard, showRoadmap, showAdmin]);

  const handleLogout = () => {
    setCurrentUser(null);
    setShowLanding(true);
    setShowRoadmap(false);
    setShowDashboard(false);
    setShowAdmin(false);
    localStorage.removeItem('aura_protocol_active_user');
    localStorage.removeItem('aura_protocol_token');
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setShowLanding(false);
  };

  const startProtocol = () => {
    setProgress(prev => ({
      ...prev,
      startDate: new Date().toISOString()
    }));
  };

  const handleMCQScoreUpdate = (questionId: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      mcqScores: {
        ...prev.mcqScores,
        [questionId]: score
      }
    }));
  };

  const handleStageComplete = () => {
    if (timerStageIndex < 4) {
      setTimerStageIndex(timerStageIndex + 1);
    }
  };

  const handleStageSkip = () => {
    setProgress(prev => ({
      ...prev,
      totalSkips: prev.totalSkips + 1
    }));
    handleStageComplete();
  };

  const handleTimerTick = (minutes: number, isOvertime: boolean) => {
    setProgress(prev => ({
      ...prev,
      totalCodedMinutes: isOvertime ? prev.totalCodedMinutes : prev.totalCodedMinutes + (1 / 60),
      totalOvertimeMinutes: isOvertime ? prev.totalOvertimeMinutes + (1 / 60) : prev.totalOvertimeMinutes
    }));
  };

  const navigateToDay = (day: number) => {
    setViewingDay(day);
    setTimerStageIndex(0);
    setShowRoadmap(false);
    setShowDashboard(false);
    setShowAdmin(false);
  };

  const handleConcludeDay = () => {
    if (!progress.completedDays.includes(activeDayNumber)) {
      setProgress(prev => ({
        ...prev,
        completedDays: [...prev.completedDays, activeDayNumber]
      }));
      updateStreak();
    }
    setShowDashboard(true);
  };

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  if (!progress.startDate) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-[3rem] p-12 shadow-2xl space-y-8 text-center animate-in fade-in zoom-in-95 duration-700">
          <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-slate-900/20">
            <ShieldCheck className="w-10 h-10 text-indigo-400" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Initialize Protocol</h1>
            <p className="text-slate-500 font-medium leading-relaxed">
              "System ready for {currentUser.username}. Prepare for 31 days of inevitable growth."
            </p>
          </div>
          <button
            onClick={startProtocol}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-3xl transition-all shadow-2xl shadow-slate-900/20 text-xl"
          >
            Initiate Training
          </button>
          <button
            onClick={handleLogout}
            className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-rose-500 transition-colors"
          >
            Switch Identity
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/30 pb-20">
      {showAdmin && currentUser?.role === 'admin' ? (
        <AdminDashboard onBack={() => setShowAdmin(false)} />
      ) : (
        <>
          <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shrink-0">
                  <LayoutGrid className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-black text-slate-900 leading-none">DSA AURA</h1>
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[8px] font-black rounded-full border border-indigo-100 uppercase">{currentUser.username}</span>
                  </div>
                </div>
              </div>

              {/* One-Row 31 Day Progress Matrix (0 to 30) */}
              <div className="flex-1 max-w-2xl bg-slate-50/80 border border-slate-100 p-3 rounded-2xl flex items-center gap-3 overflow-hidden">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0">Progress</span>
                <div className="flex gap-1 flex-1 items-center justify-between">
                  {CURRICULUM.sort((a, b) => a.day - b.day).map(d => {
                    const isCurrent = d.day === currentDayInProtocol;
                    const isSelected = d.day === activeDayNumber;
                    const isDone = progress.completedDays.includes(d.day);
                    return (
                      <button
                        key={d.day}
                        onClick={() => navigateToDay(d.day)}
                        title={`Day ${d.day}: ${d.topic}`}
                        className={`h-4 flex-1 rounded-sm transition-all border ${isSelected && !showRoadmap ? 'ring-2 ring-indigo-500 ring-offset-1 z-10' : ''
                          } ${isDone ? 'bg-indigo-600 border-indigo-700' :
                            isCurrent ? 'bg-indigo-200 animate-pulse border-indigo-300' :
                              'bg-white border-slate-200'
                          }`}
                      />
                    );
                  })}
                </div>
                <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest shrink-0">{progress.completedDays.length}/31</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setShowDashboard(!showDashboard);
                    setShowRoadmap(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${showDashboard
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                >
                  {showDashboard ? <ChevronLeft className="w-3.5 h-3.5" /> : <Activity className="w-3.5 h-3.5" />}
                  {showDashboard ? "Back to Course" : "Analytics"}
                </button>

                <button
                  onClick={() => {
                    setShowRoadmap(!showRoadmap);
                    setShowDashboard(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${showRoadmap
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                >
                  {showRoadmap ? <ChevronLeft className="w-3.5 h-3.5" /> : <MapIcon className="w-3.5 h-3.5" />}
                  {showRoadmap ? "Back to Course" : "Curriculum"}
                </button>

                {currentUser?.role === 'admin' && (
                  <button
                    onClick={() => setShowAdmin(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    Admin
                  </button>
                )}

                <div className="w-px h-8 bg-slate-100 mx-2" />

                <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 rounded-xl border border-orange-100 mr-2">
                  <Flame className={`w-4 h-4 ${progress.currentStreak > 0 ? 'text-orange-500 fill-orange-500 animate-pulse' : 'text-slate-300'}`} />
                  <span className="text-xs font-black text-orange-600">{progress.currentStreak}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                  title="Logout Operative"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <main className="max-w-6xl mx-auto px-6 py-10">
            {showDashboard ? (
              <PerformanceDashboard progress={progress} onNavigate={navigateToDay} />
            ) : showRoadmap ? (
              <StrategyRoadmap onBack={() => setShowRoadmap(false)} onNavigate={navigateToDay} />
            ) : (
              <div className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-slate-100 relative">
                  <div className="space-y-6 flex-1">
                    <div className="flex items-center gap-4">
                      <div className="px-4 py-1.5 bg-slate-900 rounded-lg shadow-xl border border-indigo-500/20 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">In Progress</span>
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Module 0{activeDayNumber}</span>
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-7xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9] drop-shadow-sm group transition-all">
                        {activeDayData.topic}
                        <span className="text-indigo-600">.</span>
                      </h2>
                      <p className="text-sm font-bold text-slate-500 max-w-xl leading-relaxed border-l-2 border-slate-200 pl-4 mt-6">
                        {activeDayData.objective}
                      </p>
                      {activeDayNumber !== currentDayInProtocol && (
                        <button
                          onClick={() => setViewingDay(null)}
                          className="mt-4 px-4 py-1.5 text-[9px] font-black uppercase rounded-lg border border-indigo-100 text-indigo-500 hover:bg-indigo-50 transition-all flex items-center gap-2 w-fit"
                        >
                          <RotateCcw size={10} /> Return to Current Module
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="hidden lg:block pb-1">
                    <RitualTimer
                      compact
                      stageIndex={timerStageIndex}
                      setStageIndex={setTimerStageIndex}
                      onStageComplete={handleStageComplete}
                      onStageSkip={handleStageSkip}
                      onTick={handleTimerTick}
                    />
                  </div>

                  <div className="lg:hidden w-full">
                    <RitualTimer
                      compact
                      stageIndex={timerStageIndex}
                      setStageIndex={setTimerStageIndex}
                      onStageComplete={handleStageComplete}
                      onStageSkip={handleStageSkip}
                      onTick={handleTimerTick}
                    />
                  </div>
                </div>

                <TodayMission
                  day={activeDayData}
                  activeSubtask={timerStageIndex}
                  onSubtaskChange={setTimerStageIndex}
                  activeMissionIndex={activeMissionIndex}
                  onMissionSelect={setActiveMissionIndex}
                  completedProblems={progress.completedProblems}
                  isCompleted={progress.completedDays.includes(activeDayData.day)}
                  onToggleComplete={(probId) => {
                    setProgress((prev) => {
                      const isDone = prev.completedProblems.includes(probId);
                      return {
                        ...prev,
                        completedProblems: isDone ? prev.completedProblems.filter((id) => id !== probId) : [...prev.completedProblems, probId],
                      };
                    });
                    updateStreak();
                  }}
                  onConcludeDay={handleConcludeDay}
                  onMCQScoreUpdate={handleMCQScoreUpdate}
                />
              </div>
            )}
          </main>
        </>
      )}
    </div>
  );
};

export default App;
