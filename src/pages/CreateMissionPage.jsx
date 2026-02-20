import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useMissions } from '../context/MissionsContext';
import { categories } from '../utils/data';
import { Plus, Trash2, Save, X } from 'lucide-react';

const CreateMissionPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'physique';

    const { addMission } = useMissions();

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState(initialCategory);
    const [duration, setDuration] = useState(30);

    const [phases, setPhases] = useState([
        {
            id: 'p_1',
            title: 'Phase 1: Preparation',
            completed: false,
            tasks: [
                { id: 't_1', title: 'Define Objective', completed: false },
                { id: 't_2', title: 'Gather Assets', completed: false }
            ]
        }
    ]);

    const handleAddPhase = () => {
        setPhases([...phases, {
            id: `p_${Date.now()}`,
            title: `Phase ${phases.length + 1}: Execution`,
            completed: false,
            tasks: [{ id: `t_${Date.now()}`, title: 'New Objective', completed: false }]
        }]);
    };

    const handleRemovePhase = (phaseIndex) => {
        const newPhases = [...phases];
        newPhases.splice(phaseIndex, 1);
        setPhases(newPhases);
    };

    const handlePhaseTitleChange = (phaseIndex, value) => {
        const newPhases = [...phases];
        newPhases[phaseIndex].title = value;
        setPhases(newPhases);
    };

    const handleAddTask = (phaseIndex) => {
        const newPhases = [...phases];
        newPhases[phaseIndex].tasks.push({
            id: `t_${Date.now()}`,
            title: '',
            completed: false
        });
        setPhases(newPhases);
    };

    const handleRemoveTask = (phaseIndex, taskIndex) => {
        const newPhases = [...phases];
        newPhases[phaseIndex].tasks.splice(taskIndex, 1);
        setPhases(newPhases);
    };

    const handleTaskTitleChange = (phaseIndex, taskIndex, value) => {
        const newPhases = [...phases];
        newPhases[phaseIndex].tasks[taskIndex].title = value;
        setPhases(newPhases);
    };

    const handleSave = () => {
        if (!title.trim() || phases.length === 0) return;

        const newMission = {
            title,
            category,
            deadline: new Date(Date.now() + duration * 24 * 60 * 60 * 1000).toISOString(),
            phases
        };

        addMission(newMission);
        navigate('/dashboard');
    };

    return (
        <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
            <header className="border-b border-white/10 pb-6 mb-8">
                <h1 className="text-4xl sm:text-5xl font-mono font-black uppercase tracking-tighter">
                    Mission Control
                </h1>
                <p className="text-gray-400 font-mono mt-2 uppercase tracking-widest text-sm">
                    Configure parameters. Define phases. Launch operation.
                </p>
            </header>

            <div className="glass-panel p-6 space-y-6">
                <div>
                    <label className="block text-sm font-mono font-bold uppercase text-gray-400 mb-2">
                        Operation Codename
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Vault Hack 10k"
                        className="w-full bg-[#0B0B0B] border border-white/10 rounded p-3 font-mono text-[#F5F5F5] focus:outline-none focus:border-[#D90429] transition-colors"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-mono font-bold uppercase text-gray-400 mb-2">
                            Classification
                        </label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full bg-[#0B0B0B] border border-white/10 rounded p-3 font-mono text-[#F5F5F5] focus:outline-none focus:border-[#D90429] transition-colors appearance-none"
                        >
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-mono font-bold uppercase text-gray-400 mb-2">
                            Duration (Days)
                        </label>
                        <input
                            type="number"
                            min="1"
                            max="365"
                            value={duration}
                            onChange={(e) => setDuration(parseInt(e.target.value) || 30)}
                            className="w-full bg-[#0B0B0B] border border-white/10 rounded p-3 font-mono text-[#F5F5F5] focus:outline-none focus:border-[#D90429] transition-colors"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {phases.map((phase, pIndex) => (
                    <motion.div
                        key={phase.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border border-white/10 rounded-xl p-6 bg-[#1A1A1A]/80 relative"
                    >
                        <button
                            onClick={() => handleRemovePhase(pIndex)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-[#D90429] transition-colors"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>

                        <div className="mb-4">
                            <label className="block text-xs font-mono font-bold uppercase text-gray-500 mb-1">
                                Phase {pIndex + 1} Title
                            </label>
                            <input
                                type="text"
                                value={phase.title}
                                onChange={(e) => handlePhaseTitleChange(pIndex, e.target.value)}
                                className="w-full sm:w-2/3 bg-transparent border-b border-white/20 pb-1 font-mono text-xl focus:outline-none focus:border-[#D90429] transition-colors"
                            />
                        </div>

                        <div className="space-y-3 mt-6">
                            {phase.tasks.map((task, tIndex) => (
                                <div key={task.id} className="flex items-center space-x-3">
                                    <span className="w-2 h-2 rounded-full bg-[#D90429]/50"></span>
                                    <input
                                        type="text"
                                        value={task.title}
                                        onChange={(e) => handleTaskTitleChange(pIndex, tIndex, e.target.value)}
                                        placeholder="Enter objective..."
                                        className="flex-1 bg-transparent border-b border-white/10 pb-1 font-mono text-sm focus:outline-none focus:border-white/50 transition-colors"
                                    />
                                    <button
                                        onClick={() => handleRemoveTask(pIndex, tIndex)}
                                        className="text-gray-600 hover:text-red-400"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}

                            <button
                                onClick={() => handleAddTask(pIndex)}
                                className="flex items-center text-xs font-mono uppercase text-[#D90429] hover:text-white transition-colors mt-2"
                            >
                                <Plus className="w-3 h-3 mr-1" /> Add Objective
                            </button>
                        </div>
                    </motion.div>
                ))}

                <button
                    onClick={handleAddPhase}
                    className="w-full py-4 border border-dashed border-white/20 rounded-xl text-gray-400 hover:text-white hover:border-white/40 transition-colors font-mono uppercase tracking-widest text-sm flex items-center justify-center"
                >
                    <Plus className="w-5 h-5 mr-2" /> Add New Phase
                </button>
            </div>

            <div className="flex justify-end pt-4 pb-12">
                <button
                    onClick={handleSave}
                    disabled={!title.trim() || phases.length === 0}
                    className="glow-btn font-mono uppercase tracking-[0.2em] px-12 opacity-90 hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed hidden sm:flex"
                >
                    <Save className="w-5 h-5 mr-3" /> Commit Operation
                </button>
            </div>
        </div>
    );
};

export default CreateMissionPage;
