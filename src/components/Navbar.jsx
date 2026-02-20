import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Crosshair, LayoutDashboard, PlusCircle, ShieldAlert } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const path = location.pathname;

    return (
        <nav className="border-b border-white/10 bg-[#0B0B0B]/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5 }}>
                            <ShieldAlert className="w-8 h-8 text-[#D90429]" />
                        </motion.div>
                        <span className="font-mono font-bold text-xl uppercase tracking-widest text-[#F5F5F5] group-hover:text-[#D90429] transition-colors">
                            Heist<span className="text-[#D90429]">Fit</span>
                        </span>
                    </Link>

                    <div className="flex space-x-6">
                        <Link to="/dashboard" className={`flex items-center space-x-2 text-sm font-medium transition-colors ${path === '/dashboard' ? 'text-[#D90429]' : 'text-gray-400 hover:text-white'}`}>
                            <LayoutDashboard className="w-4 h-4" />
                            <span className="hidden sm:inline">Dashboard</span>
                        </Link>
                        <Link to="/missions" className={`flex items-center space-x-2 text-sm font-medium transition-colors ${path === '/missions' ? 'text-[#D90429]' : 'text-gray-400 hover:text-white'}`}>
                            <Crosshair className="w-4 h-4" />
                            <span className="hidden sm:inline">Missions</span>
                        </Link>
                        <Link to="/create-mission" className={`flex items-center space-x-2 text-sm font-medium transition-colors ${path === '/create-mission' ? 'text-[#D90429]' : 'text-gray-400 hover:text-white'}`}>
                            <PlusCircle className="w-4 h-4" />
                            <span className="hidden sm:inline">New Operation</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
