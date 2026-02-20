import { CheckCircle2, Circle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMissions } from '../context/MissionsContext';

const PhaseTracker = ({ missionId, phases }) => {
    const { toggleTask } = useMissions();

    return (
        <div className="mt-6 space-y-4">
            {phases.map((phase, idx) => {
                const total = phase.tasks.length;
                const completed = phase.tasks.filter((t) => t.completed).length;

                return (
                    <div key={phase.id} className="border border-white/5 bg-[#1A1A1A]/50 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-3">
                            <h4 className={`font-mono font-bold uppercase ${phase.completed ? 'text-gray-500 line-through' : 'text-[#F5F5F5]'}`}>
                                {phase.title}
                            </h4>
                            <span className="text-xs font-mono text-[#D90429]">
                                {completed}/{total}
                            </span>
                        </div>

                        <div className="space-y-2">
                            {phase.tasks.map((task) => (
                                <div
                                    key={task.id}
                                    onClick={() => toggleTask(missionId, phase.id, task.id)}
                                    className="flex items-center space-x-3 cursor-pointer group"
                                >
                                    <motion.div whileTap={{ scale: 0.8 }}>
                                        {task.completed ? (
                                            <CheckCircle2 className="w-5 h-5 text-[#D90429]" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                                        )}
                                    </motion.div>
                                    <span className={`text-sm ${task.completed ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                                        {task.title}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default PhaseTracker;
