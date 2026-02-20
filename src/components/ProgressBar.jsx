import { motion } from 'framer-motion';

const ProgressBar = ({ progress, height = 'h-2', showLabel = false }) => {
    return (
        <div className="w-full mt-4">
            {showLabel && (
                <div className="flex justify-between items-center mb-1 text-xs font-mono">
                    <span className="text-gray-400 uppercase">Extraction Progress</span>
                    <span className="text-[#D90429] font-bold">{progress}%</span>
                </div>
            )}
            <div className={`w-full bg-[#1A1A1A] rounded-full overflow-hidden border border-white/5 ${height}`}>
                <motion.div
                    className="bg-[#D90429] h-full relative"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-r from-transparent to-white/20 animate-pulse"></div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProgressBar;
