
import React, { useMemo } from 'react';
import {
    Trophy,
    Target,
    Zap,
    Flame,
    Activity,
    TrendingUp,
    Award,
    CircleDashed,
    LayoutGrid,
    ShieldCheck,
    Timer,
    AlertTriangle,
    FastForward,
    BrainCircuit,
    Binary,
    GitBranch,
    Search,
    Hash,
    Box
} from 'lucide-react';
import { Day, Progress } from '../types';
import { CURRICULUM } from '../constants';

interface PerformanceDashboardProps {
    progress: Progress;
}

const CategoryIcon: React.FC<{ category: string; className?: string }> = ({ category, className }) => {
    switch (category) {
        case 'HashMaps': return <Hash className={className} />;
        case 'Two Pointers': return <GitBranch className={className} />;
        case 'Sliding Window': return <Activity className={className} />;
        case 'Stacks': return <Box className={className} />;
        case 'Binary Search': return <Search className={className} />;
        case 'Trees': return <GitBranch className={className} />;
        case 'Tries': return <BrainCircuit className={className} />;
        case 'Heaps': return <ShieldCheck className={className} />;
        case 'Graphs': return <Binary className={className} />;
        case 'DP': return <Zap className={className} />;
        default: return <LayoutGrid className={className} />;
    }
};

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({ progress, onNavigate }) => {
    const stats = useMemo(() => {
        const totalDays = CURRICULUM.length;
        const completed = progress.completedDays.length;
        const percentage = Math.round((completed / totalDays) * 100);

        // MCQ Stats
        const mcqScores = progress.mcqScores || {};
        const totalMcqAttempted = Object.keys(mcqScores).length;
        const totalMcqCorrect = (Object.values(mcqScores) as number[]).reduce((sum, val) => sum + (val === 1 ? 1 : 0), 0);
        const averageAccuracy = totalMcqAttempted > 0 ? Math.round((totalMcqCorrect / totalMcqAttempted) * 100) : 0;

        // Aura Level Calculation (Scale 1-10)
        // Weighting: Days (100pt), Problems (20pt), MCQs (10pt)
        const completedProblemsCount = progress.completedProblems?.length || 0;
        const totalPoints: number = (completed * 100) + (completedProblemsCount * 20) + (totalMcqCorrect * 10);
        const auraLevel = Math.min(10, Math.floor(totalPoints / 400) + 1);

        // Expanded Rank System (8 Tiers)
        const getRankInfo = (days: number) => {
            if (days >= 30) return { name: "Eternal Aura", color: "from-amber-400 to-rose-600", bg: "bg-amber-500/10", border: "border-amber-500/30" };
            if (days >= 25) return { name: "Archon", color: "from-indigo-400 to-purple-600", bg: "bg-indigo-500/10", border: "border-indigo-500/30" };
            if (days >= 20) return { name: "Wraith", color: "from-slate-400 to-slate-800", bg: "bg-slate-500/10", border: "border-slate-500/30" };
            if (days >= 16) return { name: "Specter", color: "from-cyan-400 to-blue-600", bg: "bg-cyan-500/10", border: "border-cyan-500/30" };
            if (days >= 12) return { name: "Vanguard", color: "from-emerald-400 to-teal-600", bg: "bg-emerald-500/10", border: "border-emerald-500/30" };
            if (days >= 8) return { name: "Sentinel", color: "from-blue-400 to-indigo-600", bg: "bg-blue-500/10", border: "border-blue-500/30" };
            if (days >= 4) return { name: "Operative", color: "from-slate-400 to-indigo-500", bg: "bg-slate-500/10", border: "border-slate-500/30" };
            return { name: "Neophyte", color: "from-slate-300 to-slate-500", bg: "bg-slate-300/10", border: "border-slate-300/30" };
        };

        const rankInfo = getRankInfo(completed);
        const auraRank = rankInfo.name;

        // Category Mastery
        const categories = Array.from(new Set(CURRICULUM.map(d => d.category)));
        const mastery = categories.map(cat => {
            const daysInCat = CURRICULUM.filter(d => d.category === cat);
            const doneInCat = daysInCat.filter(d => progress.completedDays.includes(d.day));
            const firstDay = daysInCat.length > 0 ? daysInCat[0].day : 0;
            return {
                name: cat,
                firstDay,
                doneMissions: doneInCat.length * 4,
                totalMissions: daysInCat.length * 4,
                percent: Math.round((doneInCat.length / daysInCat.length) * 100)
            };
        }).sort((a, b) => b.percent - a.percent);

        const totalMinutes = progress.totalCodedMinutes + progress.totalOvertimeMinutes;
        const totalHours = Math.floor(totalMinutes / 60);
        const remainingMinutes = totalMinutes % 60;
        const overtimeRatio = totalMinutes > 0 ? Math.round((progress.totalOvertimeMinutes / totalMinutes) * 100) : 0;

        return {
            percentage,
            completedMissions: completed * 4,
            totalDays,
            auraLevel,
            auraRank,
            rankInfo,
            mastery,
            totalHours,
            remainingMinutes,
            overtimeRatio,
            totalMcqCorrect,
            averageAccuracy
        };
    }, [progress]);

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden flex flex-col justify-between min-h-[320px]">
                    <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                        <Trophy className="w-64 h-64" />
                    </div>
                    <div className="relative z-10 space-y-4">
                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${stats.rankInfo.bg} border ${stats.rankInfo.border} rounded-full`}>
                            <ShieldCheck className={`w-4 h-4 bg-gradient-to-br ${stats.rankInfo.color} bg-clip-text text-transparent`} />
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] bg-gradient-to-r ${stats.rankInfo.color} bg-clip-text text-transparent`}>Active Signature Verified</span>
                        </div>
                        <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">
                            Aura Level {stats.auraLevel}
                        </h2>
                        <p className="text-indigo-200/60 font-bold uppercase tracking-widest text-xs flex items-center gap-3">
                            Rank: <span className={`text-white bg-gradient-to-r ${stats.rankInfo.color} px-4 py-1.5 rounded-xl font-black shadow-lg shadow-black/20`}>{stats.auraRank}</span>
                        </p>
                    </div>

                    <div className="relative z-10 space-y-3">
                        <div className="flex justify-between items-end">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Completion</span>
                            <span className="text-2xl font-black">{stats.percentage}%</span>
                        </div>
                        <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10 p-1">
                            <div
                                className="h-full bg-indigo-500 rounded-full transition-all duration-1000 shadow-[0_0_20px_rgba(99,102,241,0.5)]"
                                style={{ width: `${stats.percentage}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-[3rem] p-10 flex flex-col justify-between shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <Zap className="w-32 h-32 text-slate-900" />
                    </div>
                    <div className="space-y-1">
                        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Total Progress</span>
                        <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">The Body Count</h3>
                    </div>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center">
                                <Flame className="w-6 h-6 text-orange-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-slate-900">{progress.currentStreak}</p>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Day Streak</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center">
                                <Target className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-slate-900">{stats.completedMissions}</p>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Missions Mastered</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center">
                                <BrainCircuit className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-slate-900">{stats.averageAccuracy}%</p>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Diagnostic Accuracy</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-slate-900">{stats.totalMcqCorrect}</p>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Interrogations Won</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Efficiency Pulse */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center shrink-0">
                        <AlertTriangle className={`w-6 h-6 ${stats.overtimeRatio > 20 ? 'text-rose-600 animate-pulse' : 'text-rose-400'}`} />
                    </div>
                    <div>
                        <p className="text-xl font-black text-slate-900">{stats.overtimeRatio}%</p>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Overtime Friction</p>
                    </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center shrink-0">
                        <FastForward className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                        <p className="text-xl font-black text-slate-900">{progress.totalSkips}</p>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tactical Skips</p>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-sm flex items-center gap-6 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                        <Activity className="w-20 h-20 text-indigo-400" />
                    </div>
                    <div>
                        <p className="text-xl font-black">{progress.totalOvertimeMinutes}m</p>
                        <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest opacity-80">Extra Mile Effort</p>
                    </div>
                </div>
            </div>

            {/* Pattern Mastery Grid */}
            <div className="space-y-8">
                <div className="flex items-center justify-between px-4">
                    <div className="space-y-1">
                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Pattern Mastery</h3>
                        <p className="text-xs text-slate-400 font-bold tracking-widest uppercase italic">Breaking the entropy of each domain.</p>
                    </div>
                    <CircleDashed className="w-6 h-6 text-indigo-200" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stats.mastery.map((cat) => (
                        <button
                            key={cat.name}
                            onClick={() => onNavigate(cat.firstDay)}
                            className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 group text-left w-full"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
                                    <CategoryIcon category={cat.name} className="w-6 h-6 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                                </div>
                                <div className="text-right">
                                    <span className="text-2xl font-black text-slate-900">{cat.percent}%</span>
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Mastery</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{cat.name}</h4>
                                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-slate-900 group-hover:bg-indigo-600 transition-all duration-700"
                                        style={{ width: `${cat.percent}%` }}
                                    />
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{cat.doneMissions} / {cat.totalMissions} Missions</span>
                                    <div className="flex gap-1">
                                        {Array.from({ length: cat.totalMissions / 4 }).map((_, i) => (
                                            <div key={i} className={`w-1 h-3 rounded-full ${i < cat.doneMissions / 4 ? 'bg-indigo-500' : 'bg-slate-100'}`} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>


        </div>
    );
};
