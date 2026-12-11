import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ClipboardList } from 'lucide-react';
import ProgressBar from '../components/ui/ProgressBar';
import StatusBadge from '../components/ui/StatusBadge';
import TiltCard from '../components/3d/TiltCard';
import { useApp } from '../context/AppContext';

export default function Checklists() {
  const { checklists } = useApp();
  const [expanded, setExpanded] = useState(null);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold gradient-text">Compliance Checklists</h2>
        <p className="text-sm text-slate-400 mt-1">Expand to view items and their compliance status</p>
      </div>

      {checklists.map((cl, ci) => (
        <motion.div
          key={cl.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: ci * 0.08 }}
        >
          <TiltCard intensity={6} className="glass rounded-2xl ring-1 ring-white/5 shadow-3d">
            <button
              onClick={() => setExpanded(expanded === cl.id ? null : cl.id)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="p-2 rounded-lg bg-brand-500/15 text-brand-300">
                    <ClipboardList size={16} />
                  </div>
                  <h3 className="font-semibold text-white">{cl.title}</h3>
                  <span className="text-xs bg-white/5 text-slate-300 px-2 py-0.5 rounded-full border border-white/10">
                    {cl.frequency}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5">
                  {cl.department} · Due {cl.dueDate}
                </p>
                <div className="mt-2 w-64"><ProgressBar value={cl.progress} /></div>
              </div>
              <motion.div
                animate={{ rotate: expanded === cl.id ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={18} className="text-slate-400" />
              </motion.div>
            </button>

            <AnimatePresence>
              {expanded === cl.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 space-y-2 border-t border-white/5 pt-3">
                    {cl.items.map((item, i) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-center justify-between bg-white/5 px-3 py-2.5 rounded-xl border border-white/5"
                      >
                        <div>
                          <p className="text-sm text-white">{item.requirement}</p>
                          <p className="text-xs text-slate-400 mt-0.5">Assignee: {item.assignee}</p>
                        </div>
                        <StatusBadge status={item.status} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </TiltCard>
        </motion.div>
      ))}
    </motion.div>
  );
}