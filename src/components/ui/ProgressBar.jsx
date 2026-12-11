import { motion } from 'framer-motion';

export default function ProgressBar({ value, color, showLabel = true, delay = 0 }) {
  const grad = () => {
    if (color) return color;
    if (value >= 80) return 'from-emerald-400 via-green-400 to-emerald-500';
    if (value >= 60) return 'from-amber-400 via-yellow-400 to-orange-500';
    return 'from-rose-400 via-pink-500 to-rose-500';
  };

  return (
    <div className="w-full">
      <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay }}
          className={`h-full bg-gradient-to-r ${grad()} rounded-full relative`}
        >
          <div className="absolute inset-0 bg-white/30 blur-sm rounded-full" />
        </motion.div>
      </div>
      {showLabel && <p className="text-xs text-slate-400 mt-1.5 font-medium">{value}%</p>}
    </div>
  );
}