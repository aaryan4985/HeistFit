import React from 'react';
import { motion } from 'framer-motion';
import { useMissions } from '../context/MissionsContext';
import ProgressBar from '../components/ProgressBar';
import PhaseTracker from '../components/PhaseTracker';
import CountdownTimer from '../components/CountdownTimer';
import { getRank, categories } from '../utils/data';
import { Target, Trash2 } from 'lucide-react';

const DashboardPage = () => {
    const { missions, getOverallProgress, deleteMission } = useMissions();
    const progress = getOverallProgress();
    const currentRank = getRank(progress);

    return (
        <div className="space-y-8 animate-fade-in">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-6">
                <div>
                    <h1 className="text-4xl font-mono font-black uppercase text-[#F5F5F5] tracking-tight">
                        Command Center
                    </h1>
                    <p className="text-gray-400 font-mono text-sm mt-1 uppercase tracking-widest">
                        System Status: Online
                    </p>
                </div>

                <div className="flex items-center space-x-4 bg-[#1A1A1A] p-3 rounded-lg border border-white/5">
                    <span className="text-3xl">{currentRank.icon}</span>
                    <div>
                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Current Rank</p>
                        <p className={`font-mono font-bold uppercase text-lg ${currentRank.tier === 'diamond' ? 'text-cyan-400' : currentRank.tier === 'gold' ? 'text-yellow-400' : currentRank.tier === 'silver' ? 'text-gray-300' : 'text-orange-400'}`}>
                            {currentRank.name}
                        </p>
                    </div>
                </div>
            </header>

            <section className="glass-panel p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-mono font-bold uppercase tracking-widest flex items-center">
                        <Target className="w-5 h-5 mr-2 text-[#D90429]" />
                        Master Completion
                    </h2>
                    <span className="font-mono font-bold text-2xl text-[#D90429]">{progress}%</span>
                </div>
                <ProgressBar progress={progress} />
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {missions.map((mission) => {
                    const category = categories.find((c) => c.id === mission.category);

                    return (
                        <motion.div
                            key={mission.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-panel p-6 relative group"
                        >
                            <button
                                onClick={() => deleteMission(mission.id)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-[#D90429] transition-colors opacity-0 group-hover:opacity-100"
                                title="Abort Mission"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>

                            <div className="mb-4">
                                <span className={`text-xs font-mono font-bold uppercase tracking-wider ${category?.color}`}>
                                    {category?.name || 'Unclassified'}
                                </span>
                                <h3 className="text-2xl font-black font-mono uppercase mt-1">
                                    {mission.title}
                                </h3>
                            </div>

                            <CountdownTimer targetDate={mission.deadline} />

                            <PhaseTracker missionId={mission.id} phases={mission.phases} />
                        </motion.div>
                    );
                })}

                {missions.length === 0 && (
                    <div className="col-span-full py-12 text-center text-gray-500 font-mono uppercase tracking-widest border border-dashed border-white/10 rounded-xl">
                        No active missions. Proceed to mission selection.
                    </div>
                )}
            </section>
        </div>
    );
};

export default DashboardPage;
