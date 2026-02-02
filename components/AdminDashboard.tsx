import React, { useEffect, useState } from 'react';
import { Shield, Users, Trash2, ArrowLeft, BarChart3, Activity, Clock, Award, Zap } from 'lucide-react';
import { api } from '../lib/api';

interface AdminDashboardProps {
    onBack: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const token = localStorage.getItem('aura_protocol_token') || '';

    const fetchUsers = async () => {
        try {
            const data = await api.getAllUsers(token);
            setUsers(data);
        } catch (err: any) {
            setError(err.message || 'Failed to sync user data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDeleteUser = async (userId: string) => {
        if (!window.confirm('Delete this user account? This action cannot be undone.')) return;
        try {
            await api.deleteUser(token, userId);
            setUsers(users.filter(u => u.id !== userId));
        } catch (err: any) {
            alert(err.message || 'Purge failed');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center">
                <div className="text-center space-y-4">
                    <Activity className="w-12 h-12 text-indigo-500 animate-pulse mx-auto" />
                    <p className="text-indigo-400 font-black uppercase tracking-[0.3em]">Loading User Data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 p-8 space-y-12">
            {/* Admin Header */}
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <button
                        onClick={onBack}
                        className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <Shield className="w-5 h-5 text-rose-500 fill-rose-500/20" />
                            <h1 className="text-sm font-black text-rose-500 uppercase tracking-[0.4em]">Administrator Access</h1>
                        </div>
                        <h2 className="text-4xl font-black text-white tracking-widest uppercase">User Management</h2>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="px-8 py-4 bg-white/5 border border-white/10 rounded-3xl text-center">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Users</p>
                        <p className="text-2xl font-black text-white">{users.length}</p>
                    </div>
                </div>
            </div>

            {error ? (
                <div className="max-w-md mx-auto p-10 bg-rose-500/10 border border-rose-500/20 rounded-[3rem] text-center">
                    <p className="text-rose-500 font-black uppercase tracking-widest">{error}</p>
                </div>
            ) : (
                <div className="max-w-7xl mx-auto grid gap-8">
                    {users.map((user) => (
                        <div key={user.id} className="p-10 bg-white/5 border border-white/10 rounded-[4rem] group hover:bg-white/[0.07] transition-all flex flex-col md:flex-row md:items-center justify-between gap-10">
                            <div className="flex items-center gap-8">
                                <div className="w-20 h-20 rounded-[2rem] bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-black text-2xl group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-xl shadow-indigo-500/10">
                                    {user.username.substring(0, 1).toUpperCase()}
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{user.username}</h3>
                                        <span className={`px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${user.role === 'admin' ? 'border-rose-500/30 bg-rose-500/10 text-rose-500' : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400'}`}>
                                            {user.role}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                        <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> Joined {new Date(user.created_at).toLocaleDateString()}</span>
                                        <span className="flex items-center gap-2"><Shield className="w-3 h-3" /> ID: {user.id}</span>
                                    </div>
                                </div>
                            </div>

                            {user.progress ? (
                                <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6 px-10 border-x border-white/5">
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Award className="w-3 h-3" /> Streak</p>
                                        <p className="text-xl font-black text-white">{user.progress.currentStreak} Days</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Activity className="w-3 h-3" /> Progress</p>
                                        <p className="text-xl font-black text-white">{user.progress.completedDays.length} Modules</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><BarChart3 className="w-3 h-3" /> Problems</p>
                                        <p className="text-xl font-black text-white">{user.progress.completedProblems.length}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Zap className="w-3 h-3" /> Assessments</p>
                                        <p className="text-xl font-black text-white">{Object.values(user.progress.mcqScores || {}).reduce((a: any, b: any) => a + b, 0)} Pts</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex-1 px-10 text-center">
                                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">Account Pending Initialization</p>
                                </div>
                            )}

                            <div className="flex items-center gap-4">
                                {user.role !== 'admin' && (
                                    <button
                                        onClick={() => handleDeleteUser(user.id)}
                                        className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-[2rem] text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-xl shadow-rose-500/5 group/delete"
                                    >
                                        <Trash2 className="w-6 h-6 group-hover/delete:scale-110 transition-transform" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
