import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Building2, Users, ClipboardList, Scale,
  CalendarCheck, FileUp, AlertTriangle, Wrench, FileBarChart, ShieldCheck
} from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/organization', label: 'Organization', icon: Building2 },
  { to: '/departments', label: 'Departments', icon: Users },
  { to: '/checklists', label: 'Checklists', icon: ClipboardList },
  { to: '/regulations', label: 'Regulations', icon: Scale },
  { to: '/audits', label: 'Audits', icon: CalendarCheck },
  { to: '/evidence', label: 'Evidence', icon: FileUp },
  { to: '/risks', label: 'Risks', icon: AlertTriangle },
  { to: '/actions', label: 'Actions', icon: Wrench },
  { to: '/reports', label: 'Reports', icon: FileBarChart }
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 min-h-screen flex flex-col relative overflow-hidden z-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c1f] via-[#0d1029] to-[#0a0c1f]" />
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="relative p-5 border-b border-white/5 flex items-center gap-3">
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="p-2 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 shadow-lg shadow-brand-500/50"
        >
          <ShieldCheck size={20} className="text-white" />
        </motion.div>
        <div>
          <h1 className="text-lg font-bold gradient-text tracking-tight">Comply360</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">Compliance Suite</p>
        </div>
      </div>

      <nav className="relative flex-1 p-3 space-y-1 overflow-y-auto">
        {links.map(({ to, label, icon: Icon }, i) => {
          const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
          return (
            <motion.div
              key={to}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, type: 'spring', stiffness: 100 }}
            >
              <NavLink
                to={to} end={to === '/'}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group ${
                  active ? 'text-white font-medium' : 'text-slate-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600/90 to-purple-600/90 shadow-lg shadow-brand-500/40"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {!active && (
                  <span className="absolute inset-0 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
                <Icon size={18} className="relative z-10" />
                <span className="relative z-10">{label}</span>
                {active && (
                  <motion.div
                    layoutId="active-glow"
                    className="absolute -inset-1 rounded-xl bg-brand-500/30 blur-xl -z-10"
                  />
                )}
              </NavLink>
            </motion.div>
          );
        })}
      </nav>

      <div className="relative p-4 border-t border-white/5">
        <p className="text-[11px] text-slate-500">v2.0 · © Comply360</p>
      </div>
    </aside>
  );
}