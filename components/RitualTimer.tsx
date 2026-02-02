
import React, { useState, useEffect } from 'react';
import { RITUAL_STAGES } from '../constants';
import { Play, Pause, RotateCcw, Timer, Zap, AlertTriangle } from 'lucide-react';

interface RitualTimerProps {
  stageIndex: number;
  setStageIndex: (index: number) => void;
  onStageComplete?: (stageIndex: number, overtimeMinutes: number) => void;
  onStageSkip?: (stageIndex: number) => void;
  onTick?: (minutes: number, isOvertime: boolean) => void;
  compact?: boolean;
}

export const RitualTimer: React.FC<RitualTimerProps> = ({
  stageIndex,
  setStageIndex,
  onStageComplete,
  onStageSkip,
  onTick,
  compact = false
}) => {
  const [timeLeft, setTimeLeft] = useState(RITUAL_STAGES[stageIndex].duration * 60);
  const [isActive, setIsActive] = useState(false);
  const [isOvertime, setIsOvertime] = useState(false);
  const [overtimeSeconds, setOvertimeSeconds] = useState(0);

  const currentStage = RITUAL_STAGES[stageIndex];
  const totalDuration = currentStage.duration * 60;

  // Update time when stage externally changes
  useEffect(() => {
    setTimeLeft(RITUAL_STAGES[stageIndex].duration * 60);
    setIsOvertime(false);
    setOvertimeSeconds(0);
  }, [stageIndex]);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        if (!isOvertime && timeLeft > 0) {
          setTimeLeft((prev) => prev - 1);
          if (timeLeft > 0 && timeLeft % 60 === 0) onTick?.(1, false);
        } else {
          setIsOvertime(true);
          setOvertimeSeconds((prev) => prev + 1);
          if (overtimeSeconds > 0 && overtimeSeconds % 60 === 0) onTick?.(1, true);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isOvertime, overtimeSeconds, onTick]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setIsOvertime(false);
    setOvertimeSeconds(0);
    setTimeLeft(currentStage.duration * 60);
  };

  const nextStage = (isManualSkip = false) => {
    // Report completion or skip
    if (isManualSkip) {
      onStageSkip?.(stageIndex);
    } else {
      onStageComplete?.(stageIndex, Math.floor(overtimeSeconds / 60));
    }

    // Advance
    if (stageIndex < RITUAL_STAGES.length - 1) {
      setStageIndex(stageIndex + 1);
    } else {
      setStageIndex(0);
    }
    setIsActive(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // SVG Circle Constants
  const size = 200;
  const strokeWidth = 8;
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;

  const progressPercent = isOvertime ? 100 : ((totalDuration - timeLeft) / totalDuration) * 100;
  const overallProgress = ((stageIndex) / RITUAL_STAGES.length) * 100 + (progressPercent / RITUAL_STAGES.length);
  const offset = circumference - (overallProgress / 100) * circumference;

  if (compact) {
    const compactSize = 52;
    const compactRadius = 24;
    const compactCircumference = 2 * Math.PI * compactRadius;
    return (
      <div className={`flex items-center gap-8 bg-white border border-slate-200 pl-8 pr-5 py-4 rounded-full shadow-sm group transition-all hover:border-indigo-200 ${isOvertime ? 'ring-2 ring-rose-500/20' : ''}`}>
        <div className="flex items-center gap-5 border-r border-slate-100 pr-5">
          <div className="relative w-[52px] h-[52px] shrink-0">
            <svg width="52" height="52" className="transform -rotate-90">
              <circle cx="26" cy="26" r={compactRadius} stroke="currentColor" strokeWidth="3" fill="transparent" className="text-slate-100" />
              <circle
                cx="26" cy="26" r={compactRadius} stroke="currentColor" strokeWidth="3" fill="transparent"
                strokeDasharray={compactCircumference}
                style={{ strokeDashoffset: compactCircumference - (overallProgress / 100) * compactCircumference, transition: 'stroke-dashoffset 0.5s ease-out' }}
                strokeLinecap="round"
                className={isOvertime ? 'text-rose-500' : 'text-indigo-600'}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Timer className={`w-5 h-5 ${isOvertime ? 'text-rose-500' : 'text-indigo-400'}`} />
            </div>
          </div>
          <div className="flex flex-col min-w-[140px]">
            <div className="flex items-center gap-2">
              <span className={`text-[16px] font-black tabular-nums leading-none ${isOvertime ? 'text-rose-600' : 'text-slate-900'}`}>
                {isOvertime ? `+${formatTime(overtimeSeconds)}` : formatTime(timeLeft)}
              </span>
              <span className="text-[9px] font-black text-indigo-500/50 bg-indigo-50 px-1.5 py-0.5 rounded-md uppercase">Phase {stageIndex + 1}/{RITUAL_STAGES.length}</span>
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1.5 whitespace-nowrap">{currentStage.stage}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={toggleTimer} className={`w-10 h-10 flex items-center justify-center rounded-full transition-all shadow-lg shadow-indigo-500/10 ${isActive ? 'bg-slate-100 text-slate-600' : isOvertime ? 'bg-rose-600 text-white shadow-rose-500/20' : 'bg-indigo-600 text-white shadow-indigo-500/20'}`}>
            {isActive ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
          </button>
          <button onClick={() => nextStage(isOvertime ? false : true)} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors border border-slate-100">
            {isOvertime ? <AlertTriangle size={16} /> : <Zap size={16} />}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-[3rem] p-8 shadow-sm relative group overflow-hidden">
      <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-50 transition-colors ${isOvertime ? 'bg-rose-100' : 'bg-indigo-50'}`} />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-8">
          <svg width={size} height={size} className="transform -rotate-90">
            <circle cx={center} cy={center} r={radius} stroke="currentColor" strokeWidth={strokeWidth} fill="transparent" className="text-slate-100" />
            <circle
              cx={center} cy={center} r={radius} stroke="currentColor" strokeWidth={strokeWidth} fill="transparent"
              strokeDasharray={circumference}
              style={{ strokeDashoffset: offset, transition: 'stroke-dashoffset 0.5s ease-out' }}
              strokeLinecap="round"
              className={isOvertime ? 'text-rose-500' : 'text-indigo-600'}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-[9px] font-black uppercase tracking-[0.2em] mb-1 ${isOvertime ? 'text-rose-500' : 'text-slate-400'}`}>
              {isOvertime ? 'Overtime' : 'Session'}
            </span>
            <div className={`text-4xl font-black tracking-tighter tabular-nums leading-none ${isOvertime ? 'text-rose-600' : 'text-slate-900'}`}>
              {isOvertime ? `+${formatTime(overtimeSeconds)}` : formatTime(timeLeft)}
            </div>
            <div className="mt-2 flex gap-1">
              {RITUAL_STAGES.map((_, i) => (
                <div key={i} className={`h-1 rounded-full transition-all ${i < stageIndex ? 'bg-indigo-600 w-4' : i === stageIndex ? 'bg-indigo-400 w-6 animate-pulse' : 'bg-slate-100 w-2'}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="w-full space-y-6">
          <div className="text-center">
            <h4 className={`text-xs font-black uppercase tracking-widest mb-1 ${isOvertime ? 'text-rose-600' : 'text-slate-800'}`}>{currentStage.stage}</h4>
            <p className="text-[10px] text-slate-400 font-bold leading-tight px-4 tracking-tight">{currentStage.description}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={toggleTimer}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${isActive
                ? 'bg-slate-100 text-slate-600 border border-slate-200'
                : isOvertime
                  ? 'bg-rose-600 text-white shadow-xl shadow-rose-600/20 hover:bg-rose-500'
                  : 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 hover:bg-indigo-500'
                }`}
            >
              {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isActive ? 'Hold' : isOvertime ? 'Resolve' : 'Engage'}
            </button>
            <button onClick={resetTimer} className="w-12 flex items-center justify-center bg-slate-50 text-slate-300 rounded-2xl hover:text-slate-900 transition-colors border border-slate-100" title="Reset Current Stage">
              <RotateCcw className="w-4 h-4" />
            </button>
            <button onClick={() => nextStage(isOvertime ? false : true)} className={`w-12 flex items-center justify-center bg-slate-50 text-slate-300 rounded-2xl transition-colors border border-slate-100 ${isOvertime ? 'hover:text-rose-600' : 'hover:text-indigo-600'}`} title={isOvertime ? "Conclude Stage" : "Skip Stage"}>
              {isOvertime ? <AlertTriangle className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
            </button>
          </div>

          <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Ritual Status</span>
              <span className={`text-[10px] font-black ${isOvertime ? 'text-rose-500' : 'text-indigo-600'}`}>
                {isOvertime ? 'Efficiency Drop' : `${Math.round(overallProgress)}% Done Today`}
              </span>
            </div>
            <Timer className={`w-4 h-4 ${isOvertime ? 'text-rose-200 animate-pulse' : 'text-slate-200'}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
