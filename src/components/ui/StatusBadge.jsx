import { motion } from 'framer-motion';

const map = {
  'Compliant':     'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Non-Compliant': 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  'In Progress':   'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Pending':       'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Open':          'bg-rose-500/15 text-rose-300 border-rose-500/30',
  'Resolved':      'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Verified':      'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Closed':        'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Scheduled':     'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'Completed':     'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Critical':      'bg-rose-500/15 text-rose-300 border-rose-500/30',
  'High':          'bg-orange-500/15 text-orange-300 border-orange-500/30',
  'Medium':        'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Low':           'bg-slate-500/15 text-slate-300 border-slate-500/30'
};

export default function StatusBadge({ status }) {
  const isCritical = ['Critical', 'Non-Compliant', 'Open'].includes(status);
  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${map[status] || 'bg-slate-500/15 text-slate-300 border-slate-500/30'}`}
    >
      {isCritical && (
        <span className="relative flex w-1.5 h-1.5">
          <span className="absolute inline-flex w-full h-full rounded-full bg-current opacity-75 animate-ping" />
          <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-current" />
        </span>
      )}
      {status}
    </motion.span>
  );
}