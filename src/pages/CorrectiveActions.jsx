import { motion } from 'framer-motion';
import StatusBadge from '../components/ui/StatusBadge';
import { useApp } from '../context/AppContext';

const columns = ['Open', 'In Progress', 'Resolved', 'Verified'];
const colStyles = {
  Open:          'border-t-rose-400/70 from-rose-500/5',
  'In Progress': 'border-t-amber-400/70 from-amber-500/5',
  Resolved:      'border-t-emerald-400/70 from-emerald-500/5',
  Verified:      'border-t-brand-400/70 from-brand-500/5'
};

export default function CorrectiveActions() {
  const { actions, updateActionStatus } = useApp();
  const nextStatus = { Open: 'In Progress', 'In Progress': 'Resolved', Resolved: 'Verified', Verified: 'Verified' };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold gradient-text">Corrective Actions</h2>
        <p className="text-sm text-slate-400 mt-1">Track remediation from discovery to closure</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {columns.map((col, ci) => {
          const items = actions.filter(a => a.status === col);
          return (
            <motion.div
              key={col}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.1 }}
              className={`glass rounded-2xl border-t-4 ${colStyles[col]} bg-gradient-to-b to-transparent shadow-3d`}
            >
              <div className="p-3 border-b border-white/5 flex items-center justify-between">
                <h3 className="font-semibold text-white text-sm">{col}</h3>
                <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-slate-300 font-medium">{items.length}</span>
              </div>
              <div className="p-2 space-y-2 min-h-[200px]">
                {items.map((a, i) => (
                  <motion.div
                    key={a.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className="bg-white/5 rounded-xl p-3 border border-white/10 shadow-md hover:shadow-glow-brand/30 transition"
                  >
                    <p className="text-sm font-medium text-white">{a.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{a.department} · {a.owner}</p>
                    <div className="flex items-center justify-between mt-2">
                      <StatusBadge status={a.priority} />
                      <span className="text-xs text-slate-500">{a.dueDate}</span>
                    </div>
                    {a.status !== 'Verified' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => updateActionStatus(a.id, nextStatus[a.status])}
                        className="mt-2 w-full text-xs py-1.5 bg-gradient-to-r from-brand-600 to-purple-600 text-white rounded-lg font-medium"
                      >
                        Move to {nextStatus[a.status]}
                      </motion.button>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}