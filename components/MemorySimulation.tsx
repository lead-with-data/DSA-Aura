import React, { useState, useEffect } from 'react';
import { Database, Search, ArrowRight, Zap, Clock, Cpu } from 'lucide-react';

export const MemorySimulation: React.FC = () => {
    const [mode, setMode] = useState<'array' | 'linked'>('array');
    const [target, setTarget] = useState<number | null>(null);
    const [scanning, setScanning] = useState(false);
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);
    const [found, setFound] = useState(false);
    const [ops, setOps] = useState(0);

    // Simulation Data: 10 random numbers
    const data = [12, 45, 7, 89, 23, 56, 91, 34, 67, 8];
    const targetVal = 56; // We search for 56

    const startScan = (newMode: 'array' | 'linked') => {
        if (scanning) return;
        setMode(newMode);
        setTarget(targetVal); // Always search for 56 for demo
        setScanning(true);
        setCurrentIndex(null);
        setFound(false);
        setOps(0);
    };

    useEffect(() => {
        if (!scanning) return;

        let idx = 0;
        const interval = setInterval(() => {
            if (mode === 'array' && idx === 5) { // 56 is at index 5
                // Array Optimization Sim: If sorted/indexed, we jump. But raw array implies scan unless we simulate O(1) Access.
                // Let's simulate O(1) Direct Access vs O(N) Scan for Linked List. 
                // Actually, let's show O(1) Index Access vs O(N) Linear Search.
            }

            setCurrentIndex(idx);
            setOps(prev => prev + 1);

            if (data[idx] === targetVal) {
                setFound(true);
                setScanning(false);
                clearInterval(interval);
            } else {
                idx++;
                if (idx >= data.length) {
                    setScanning(false);
                    clearInterval(interval);
                }
            }
        }, mode === 'array' ? 800 : 800); // Same speed to compare logic, but we can visualize "jumps" later.

        return () => clearInterval(interval);
    }, [scanning, mode]);

    // Special "Instant Access" mode for Array O(1)
    const instantAccess = () => {
        if (scanning) return;
        setMode('array');
        setScanning(true);
        setCurrentIndex(5);
        setOps(1); // O(1)
        setFound(true);
        setTimeout(() => setScanning(false), 1000);
    };

    return (
        <div className="space-y-8 p-8 bg-slate-900 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            <div className="relative z-10 text-center space-y-4">
                <h3 className="text-2xl font-black text-white uppercase tracking-widest flex items-center justify-center gap-3">
                    <Cpu className="w-8 h-8 text-indigo-400" />
                    Memory 101: Access Simulation
                </h3>
                <p className="text-slate-400 max-w-lg mx-auto font-medium">
                    Why do we care about Data Structures? Because <span className="text-indigo-400">how</span> you store data determines <span className="text-indigo-400">how fast</span> you can retrieve it.
                </p>
            </div>

            {/* Visualizer Stage */}
            <div className="bg-slate-950/50 p-6 rounded-3xl border border-white/5 relative min-h-[160px] flex items-center justify-center gap-2">
                {data.map((val, i) => (
                    <div key={i} className="relative group">
                        {/* Connection Line (Linked List Mode) */}
                        {mode === 'linked' && i < data.length - 1 && (
                            <div className={`absolute top-1/2 left-full w-4 h-0.5 -translate-y-1/2 z-0 ${currentIndex === i ? 'bg-indigo-500' : 'bg-slate-700'}`} />
                        )}

                        {/* Node */}
                        <div
                            className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center text-sm md:text-xl font-bold transition-all duration-300 relative z-10
                        ${found && val === targetVal ? 'bg-emerald-500 text-white scale-110 shadow-[0_0_30px_rgba(16,185,129,0.5)]' :
                                    currentIndex === i ? 'bg-indigo-600 text-white scale-110 shadow-[0_0_30px_rgba(79,70,229,0.5)]' :
                                        'bg-slate-800 text-slate-500 border border-slate-700'}`}
                        >
                            {val}
                            <span className="absolute -top-6 text-[9px] text-slate-500 font-mono opacity-50">0x{i}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                    onClick={() => startScan('linked')}
                    disabled={scanning}
                    className="p-4 bg-slate-800 hover:bg-slate-700 rounded-2xl flex flex-col items-center gap-2 border border-white/5 transition-all disabled:opacity-50"
                >
                    <div className="flex items-center gap-2 text-rose-400 font-bold uppercase text-xs tracking-widest">
                        <Clock className="w-4 h-4" /> Linear Scan O(N)
                    </div>
                    <div className="text-[10px] text-slate-400">Simulates Linked List / Unsorted Array</div>
                </button>

                <button
                    onClick={instantAccess}
                    disabled={scanning}
                    className="p-4 bg-indigo-900/30 hover:bg-indigo-900/50 rounded-2xl flex flex-col items-center gap-2 border border-indigo-500/30 transition-all disabled:opacity-50"
                >
                    <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase text-xs tracking-widest">
                        <Zap className="w-4 h-4" /> Index Access O(1)
                    </div>
                    <div className="text-[10px] text-indigo-300/60">Simulates Hash Map / Array Index</div>
                </button>

                <div className="p-4 bg-slate-950 rounded-2xl flex flex-col items-center justify-center border border-white/10">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Operations</span>
                    <span className={`text-3xl font-black ${ops === 1 ? 'text-emerald-400' : 'text-white'}`}>
                        {ops} <span className="text-xs text-slate-600 font-black">Cycles</span>
                    </span>
                </div>
            </div>

            {/* Takeaway Info */}
            <div className="p-6 bg-slate-800/50 rounded-3xl border border-white/5">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-indigo-500/20 rounded-xl">
                        <Database className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wide">The Goal of DSA</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            We arrange data in memory (structures) so that we can reduce the number of operations (algorithms) needed to retrieve it.
                            Optimization is simpler than you think: <b className="text-white">Spend Memory to save Time.</b>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
