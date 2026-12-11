import { useRef } from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '../AnimatedCounter';

const tones = {
  green: { grad: 'from-emerald-500/20 via-emerald-500/5 to-transparent', icon: 'text-emerald-400', ring: 'ring-emerald-500/30', glow: 'shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)]' },
  red:   { grad: 'from-rose-500/20 via-rose-500/5 to-transparent',       icon: 'text-rose-400',    ring: 'ring-rose-500/30',    glow: 'shadow-[0_0_40px_-10px_rgba(244,63,94,0.5)]' },
  amber: { grad: 'from-amber-500/20 via-amber-500/5 to-transparent',     icon: 'text-amber-400',   ring: 'ring-amber-500/30',   glow: 'shadow-[0_0_40px_-10px_rgba(245,158,11,0.5)]' },
  brand: { grad: 'from-brand-500/20 via-purple-500/5 to-transparent',    icon: 'text-brand-300',   ring: 'ring-brand-500/30',   glow: 'shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)]' }
};

export default function KpiCard({ title, value, subtitle, icon: Icon, tone = 'brand', suffix = '' }) {
  const t = tones[tone];
  const ref = useRef(null);
  const numericValue = typeof value === 'string' ? parseFloat(value) : value;
  const isNumeric = !isNaN(numericValue);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y - r.height / 2) / r.height) * -10;
    const ry = ((x - r.width / 2) / r.width) * 10;
    ref.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px)`;
    ref.current.style.setProperty('--mx', `${x}px`);
    ref.current.style.setProperty('--my', `${y}px`);
  };

  const onLeave = () => {
    ref.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
  };

  return (
    <div className="scene-3d">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, y: 30, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
        className={`relative overflow-hidden rounded-2xl glass ring-1 ${t.ring} p-5 ${t.glow} transition-transform duration-150`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${t.grad} pointer-events-none`} />
        {/* Glow that follows cursor */}
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity pointer-events-none"
          style={{
            background: 'radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(139,92,246,0.15), transparent 40%)'
          }}
        />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-400 font-medium">{title}</p>
            <p className="text-3xl font-bold text-white mt-1 tracking-tight">
              {isNumeric ? <AnimatedCounter value={numericValue} suffix={suffix} /> : value}
            </p>
            {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
          </div>
          {Icon && (
            <motion.div
              initial={{ scale: 0.6, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className={`p-3 rounded-xl bg-white/5 ${t.icon} backdrop-blur`}
              style={{ transform: 'translateZ(20px)' }}
            >
              <Icon size={22} />
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}