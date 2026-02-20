import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, Shield, Zap, DollarSign, Brain } from 'lucide-react';
import { categories } from '../utils/data';

const iconMap = {
    physique: <Zap className="w-8 h-8" />,
    fuel: <Shield className="w-8 h-8" />,
    freedom: <DollarSign className="w-8 h-8" />,
    alpha: <Brain className="w-8 h-8" />
};

const MissionSelectionPage = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            <header className="border-b border-white/10 pb-6 mb-8 text-center sm:text-left">
                <h1 className="text-4xl sm:text-5xl font-mono font-black uppercase tracking-tighter">
                    Mission Selection
                </h1>
                <p className="text-gray-400 font-mono mt-2 uppercase tracking-widest text-sm">
                    Select your objective. Plan the heist. Execute.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((category, index) => (
                    <motion.div
                        key={category.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-panel p-6 border-l-4 group hover:border-l-8 transition-all cursor-pointer"
                        style={{ borderLeftColor: category.color.replace('text-', 'bg-').split('-')[1] }} // simplified approach for visual hint
                    >
                        <div className={`mb-4 ${category.color}`}>
                            {iconMap[category.id] || <Shield className="w-8 h-8" />}
                        </div>
                        <h2 className="text-2xl font-bold font-mono uppercase mb-2">
                            {category.name}
                        </h2>
                        <p className="text-gray-400 mb-6 min-h-[48px]">
                            {category.description}
                        </p>

                        <Link to={`/create-mission?category=${category.id}`}>
                            <button className={`w-full py-3 rounded uppercase font-bold tracking-widest text-sm bg-white/5 hover:bg-white/10 transition-colors border border-white/10 group-hover:border-white/20 ${category.color}`}>
                                Draft Plan
                            </button>
                        </Link>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="text-gray-500 font-mono mb-4 uppercase tracking-widest text-xs">
                    Or formulate a completely custom operation
                </p>
                <Link to="/create-mission">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center px-6 py-3 bg-white/5 hover:bg-[#D90429] border border-[#D90429] rounded transition-colors font-mono uppercase font-bold tracking-widest"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Custom Mission
                    </motion.button>
                </Link>
            </div>
        </div>
    );
};

export default MissionSelectionPage;
