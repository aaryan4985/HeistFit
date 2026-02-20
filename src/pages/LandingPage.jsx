import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Lock, Search, ShieldAlert } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 space-y-12 relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="z-10 text-center flex flex-col items-center relative"
            >
                <motion.div
                    animate={{
                        boxShadow: ['0px 0px 10px #D90429', '0px 0px 30px #D90429', '0px 0px 10px #D90429'],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="p-6 rounded-full bg-[#1A1A1A] border-4 border-[#D90429] mb-8 relative group cursor-pointer"
                >
                    <Lock className="w-16 h-16 text-[#F5F5F5]" />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1, scale: 1.1 }}
                        className="absolute inset-0 bg-[#D90429] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <ShieldAlert className="w-12 h-12 text-[#F5F5F5] mix-blend-screen" />
                    </motion.div>
                </motion.div>

                <h1 className="text-6xl sm:text-7xl font-mono font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-400 to-[#1A1A1A] mb-4 uppercase drop-shadow-lg">
                    Mastermind <br />
                    <span className="text-[#D90429] drop-shadow-[0_0_15px_rgba(217,4,41,0.8)]">Protocol</span>
                </h1>

                <p className="max-w-xl text-lg sm:text-xl text-gray-400 font-mono mb-8 font-light lowercase tracking-widest">
                    Initiate protocol. Execute phases. Unlock the vault.
                    <br />Fitness & Financial supremacy.
                </p>

                <Link to="/dashboard">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="glow-btn font-mono uppercase tracking-[0.2em]"
                    >
                        Enter The Mission
                    </motion.button>
                </Link>
            </motion.div>

            <div className="hidden lg:block absolute left-10 bottom-10 space-y-2 font-mono text-xs text-[#D90429]/60">
                <p className="animate-pulse">SYSTEM COMPROMISED: FALSE</p>
                <p>FIREWALL STATUS: ACTIVE</p>
                <p>ENCRYPTION: 256-BIT AES</p>
                <p>OPERATION CAPACITY: 100%</p>
            </div>

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full z-0 animate-[spin_60s_linear_infinite]"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#D90429]/10 rounded-full z-0 animate-[spin_40s_linear_infinite_reverse]"></div>
        </div>
    );
};

export default LandingPage;
