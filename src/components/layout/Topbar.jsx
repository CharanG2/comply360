import { motion } from 'framer-motion';
import { Bell, Search, LogOut, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function Topbar() {
  const { org, currentUser, logout } = useApp();
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 glass border-b border-white/5 px-6 py-3 flex items-center justify-between"
    >
      <div>
        <h2 className="text-lg font-bold text-white">{org.name}</h2>
        <p className="text-xs text-slate-400">{org.industry}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
          <input
            placeholder="Search…"
            className="pl-9 pr-3 py-2 text-sm rounded-xl bg-white/5 border border-white/10 w-64 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:bg-white/10 transition"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          className="relative p-2 rounded-xl hover:bg-white/5"
        >
          <Bell size={18} className="text-slate-300" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-ping" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
        </motion.button>
        <div className="flex items-center gap-3 border-l border-white/10 pl-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-glow-brand">
              {currentUser?.name?.[0]?.toUpperCase() || 'A'}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0f1224]" />
          </div>
          <div className="text-xs">
            <p className="font-semibold text-white">{currentUser?.name || 'Admin'}</p>
            <p className="text-slate-500 flex items-center gap-1"><Zap size={10} className="text-amber-400" /> Premium</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => { logout(); navigate('/login'); }}
          className="p-2 rounded-xl hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition"
        >
          <LogOut size={18} />
        </motion.button>
      </div>
    </motion.header>
  );
}