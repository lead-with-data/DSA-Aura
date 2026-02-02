import React from 'react';
import { Cpu, HardDrive, Zap, Layers, Server, Microchip, Activity, Database, Terminal, Code, ShieldCheck } from 'lucide-react';

interface SystemsCoreProps {
    template?: string;
}

export const SystemsCore: React.FC<SystemsCoreProps> = ({ template }) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {template ? (
                <div className="space-y-8">
                    {/* Pattern Drill Header */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-12 relative overflow-hidden space-y-4">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.05] pointer-events-none">
                            <Terminal className="w-64 h-64 text-indigo-400" />
                        </div>
                        <div className="relative z-10 inline-flex p-4 bg-indigo-500/20 rounded-2xl mb-2">
                            <Layers className="w-8 h-8 text-indigo-400" />
                        </div>
                        <h3 className="relative z-10 text-3xl font-black text-white uppercase tracking-tighter">Neural Pattern Drill</h3>
                        <p className="relative z-10 text-slate-400 max-w-2xl text-lg leading-relaxed font-medium">
                            Reconstruct the core boilerplate from memory. <span className="text-indigo-400">Tactical recall</span> is the difference between passing and failing an elite interview.
                        </p>
                    </div>

                    {/* Template Display */}
                    <div className="bg-slate-900 rounded-[3.5rem] p-10 font-mono text-sm leading-relaxed relative overflow-hidden group shadow-2xl border border-slate-800">
                        <div className="absolute top-4 right-8 flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                        </div>
                        <pre className="relative z-10 whitespace-pre-wrap text-indigo-300">
                            {template || `# Neural Lock phase.\n# Pattern reconstruction protocol...`}
                        </pre>
                        <Code className="absolute -bottom-8 -right-8 w-40 h-40 text-slate-800 opacity-20" />
                    </div>

                    {/* Discipline Note */}
                    <div className="p-8 bg-indigo-50 rounded-[2.5rem] border border-indigo-100 flex items-start gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/20">
                            <ShieldCheck className="w-6 h-6 text-white" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Mastery Protocol</p>
                            <p className="text-sm text-indigo-700/80 leading-relaxed font-bold">
                                Physically type every line in your local IDE. Do not copy-paste. This builds muscle memory for complex recursion and pointer manipulation.
                            </p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-8">
                    {/* Header */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 relative overflow-hidden text-center space-y-4">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                        <div className="relative z-10 inline-flex p-4 bg-indigo-500/20 rounded-2xl mb-2">
                            <Server className="w-8 h-8 text-indigo-400" />
                        </div>
                        <h3 className="relative z-10 text-3xl font-black text-white uppercase tracking-tighter">The Latency Hierarchy</h3>
                        <p className="relative z-10 text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                            High-performance engineering is about respecting physical distance.
                            <br />Your code doesn't run in a void; it runs on silicon where <span className="text-indigo-400">every nanosecond costs money</span>.
                        </p>
                    </div>

                    <div className="grid gap-6">
                        {/* CPU & Registers */}
                        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-start group hover:border-slate-300 transition-all">
                            <div className="space-y-3 shrink-0 text-center md:text-left">
                                <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                                    <Microchip className="w-10 h-10 text-emerald-600" />
                                </div>
                                <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-black uppercase tracking-widest text-center">
                                    ~0.5 ns
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                                    L1 Cache & Registers
                                    <span className="text-xs text-slate-400 font-medium normal-case tracking-normal">(The "Hot" Zone)</span>
                                </h4>
                                <p className="text-slate-600 font-medium leading-relaxed text-sm">
                                    <strong className="text-slate-900">Why DSA matters here:</strong> Primitive types (int, bool) live here.
                                    Access is instant. This is why we prefer <code className="bg-slate-200 px-1 rounded text-slate-800">int[]</code> over <code className="bg-slate-200 px-1 rounded text-slate-800">ArrayList&lt;Integer&gt;</code> in critical loops—to avoid "boxing" overhead and keep data hot in the cache (Spatial Locality).
                                </p>
                            </div>
                        </div>

                        {/* RAM */}
                        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-start group hover:border-slate-300 transition-all">
                            <div className="space-y-3 shrink-0 text-center md:text-left">
                                <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                                    <Zap className="w-10 h-10 text-indigo-600" />
                                </div>
                                <div className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-[10px] font-black uppercase tracking-widest text-center">
                                    ~100 ns
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                                    Main Memory (RAM)
                                    <span className="text-xs text-slate-400 font-medium normal-case tracking-normal">(Heap & Stack)</span>
                                </h4>
                                <p className="text-slate-600 font-medium leading-relaxed text-sm">
                                    <strong className="text-slate-900">The Cost of a "Cache Miss":</strong> Fetching from RAM is ~200x slower than L1 cache.
                                    <br />
                                    Linked Lists (Scattered memory) cause constant cache misses. Arrays (Contiguous memory) allow the CPU to pre-fetch data.
                                    <br />
                                    <span className="text-indigo-600 font-bold">Concept:</span> We use HashMaps here to trade <span className="italic">Memory Space</span> for <span className="italic">CPU Cycles</span> (avoiding nested loops).
                                </p>
                            </div>
                        </div>

                        {/* Disk / Network */}
                        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-start group hover:border-slate-300 transition-all">
                            <div className="space-y-3 shrink-0 text-center md:text-left">
                                <div className="w-20 h-20 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                                    <Database className="w-10 h-10 text-rose-600" />
                                </div>
                                <div className="px-3 py-1 bg-rose-100 text-rose-700 rounded-lg text-[10px] font-black uppercase tracking-widest text-center">
                                    ~10 ms+
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                                    Disk & Network I/O
                                    <span className="text-xs text-slate-400 font-medium normal-case tracking-normal">(The Bottleneck)</span>
                                </h4>
                                <p className="text-slate-600 font-medium leading-relaxed text-sm">
                                    <strong className="text-slate-900">The "Million Cycle" Penalty.</strong> Accessing an SSD or Network is ~1,000,000x slower than registers.
                                    <br />
                                    When you write <code className="bg-slate-200 px-1 rounded text-slate-800">db.query()</code> inside a loop, you kill the system.
                                    <br />
                                    <span className="text-rose-600 font-bold">Optimization Goal:</span> Load data into RAM once (Batching), process it efficiently (Algo), then write back. Never chat with disk inside a hot path.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* The Engineer's Perspective */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 space-y-6">
                        <div className="flex items-center gap-4 border-b border-indigo-500/20 pb-4">
                            <Activity className="w-6 h-6 text-indigo-400" />
                            <h4 className="text-lg font-black text-indigo-400 uppercase tracking-widest">The Throughput Equation</h4>
                        </div>
                        <div className="space-y-4 text-slate-300 font-medium leading-loose text-sm">
                            <p>
                                Modern CPUs operate at <span className="text-white font-bold">3GHz+</span>. That's 3 billion cycles per second.
                                If your algorithm forces the CPU to wait for RAM (Pointer Chasing) or Disk (I/O), those cycles are wasted.
                            </p>
                            <p>
                                <span className="text-emerald-400 font-bold">Big O describes Scalability.</span> But <span className="text-emerald-400 font-bold">Data Structures describe Locality.</span>
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-slate-400">
                                <li><strong className="text-white">Arrays:</strong> Excellent locality. CPU Pre-fetcher friendly.</li>
                                <li><strong className="text-white">Linked Lists / Trees:</strong> Poor locality. Pointer jumping causes stalls.</li>
                                <li><strong className="text-white">HashMaps:</strong> O(1) mathematical average, but random memory access pattern.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
