import { motion } from 'framer-motion';
import AnimatedCounter from '../AnimatedCounter';

const tones = {
  green:   { bg: 'from-emerald-500/10 to-emerald-500/0',  icon: 'bg-emerald-500/15 text-emerald-600',  ring: 'ring-emerald-500/20' },
  red:     { bg: 'from-rose-500/10 to-rose-500/0',        icon: 'bg-rose-500/15 text-rose-600',        ring: 'ring-rose-500/20' },
  amber:   { bg: 'from-amber-500/10 to-amber-500/0',      icon: 'bg-amber-500/15 text-amber-600',      ring: 'ring-amber-500/20' },
  brand:   { bg: 'from-brand-500/10 to-brand-500/0',      icon: 'bg-brand-500/15 text-brand-600',      ring: 'ring-brand-500/20' }
};

export default function KpiCard({ title, value, subtitle, icon: Icon, tone = 'brand', suffix = '' }) {
  const t = tones[tone];
  const numericValue = typeof value === 'string' ? parseFloat(value) : value;
  const isNumeric = !isNaN(numericValue);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl bg-white p-5 shadow-card ring-1 ${t.ring} hover:shadow-card-hover cursor-default`}
    >
      {/* gradient backdrop */}
      <div className={`absolute inset-0 bg-gradient-to-br ${t.bg} pointer-events-none`} />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <p className="text-3xl font-bold text-slate-800 mt-1 tracking-tight">
            {isNumeric ? <AnimatedCounter value={numericValue} suffix={suffix} /> : value}
          </p>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {Icon && (
          <motion.div
            initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
            className={`p-3 rounded-xl ${t.icon}`}
          >
            <Icon size={22} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}