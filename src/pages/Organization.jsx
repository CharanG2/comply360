import { motion } from 'framer-motion';
import { Building2, Mail, Phone, MapPin, Calendar, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TiltCard from '../components/3d/TiltCard';

export default function Organization() {
  const { org } = useApp();

  const rows = [
    { icon: Building2, label: 'Registration No.', value: org.regNumber },
    { icon: Mail, label: 'Email', value: org.email },
    { icon: Phone, label: 'Phone', value: org.phone },
    { icon: MapPin, label: 'Address', value: org.address },
    { icon: Calendar, label: 'Registered On', value: org.createdAt }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold gradient-text">Organization</h2>
        <p className="text-sm text-slate-400 mt-1">Your company profile and registration details</p>
      </div>

      {/* Hero card */}
      <TiltCard className="glass rounded-2xl p-6 ring-1 ring-white/5 shadow-3d">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 text-white flex items-center justify-center text-2xl font-bold shadow-glow-brand glow-pulse"
          >
            {org.logo}
          </motion.div>
          <div>
            <h3 className="text-2xl font-bold text-white">{org.name}</h3>
            <p className="text-sm text-slate-400 mt-0.5 flex items-center gap-1.5">
              <Shield size={14} className="text-emerald-400" />
              {org.industry}
            </p>
          </div>
        </div>
      </TiltCard>

      {/* Details */}
      <TiltCard className="glass rounded-2xl p-6 ring-1 ring-white/5">
        <h3 className="font-bold text-white mb-4">Organization Details</h3>
        <div className="space-y-4">
          {rows.map(({ icon: Icon, label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="flex items-start gap-3 text-sm border-b border-white/5 pb-3 last:border-0"
            >
              <div className="p-2 rounded-lg bg-white/5">
                <Icon size={16} className="text-brand-300" />
              </div>
              <div>
                <p className="text-slate-500 text-xs">{label}</p>
                <p className="text-white font-medium">{value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </TiltCard>
    </motion.div>
  );
}