import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ComplianceOrb from '../components/3d/ComplianceOrb';
import ParticleField from '../components/3d/ParticleField';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@acmecorp.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (login(email, password)) navigate('/');
    else setError('Invalid credentials');
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#070812] flex items-center">
      <ParticleField />
      <div className="absolute inset-0 bg-gradient-to-br from-[#070812] via-[#0a0c1f] to-[#0f0a2e]" />

      <div className="relative z-10 w-full grid lg:grid-cols-2 gap-8 px-8 max-w-7xl mx-auto items-center">
        {/* Left – 3D Orb */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block"
        >
          <ComplianceOrb height={550} />
          <div className="text-center -mt-8">
            <h2 className="text-4xl font-bold gradient-text">Comply360</h2>
            <p className="text-slate-400 mt-2 max-w-md mx-auto">
              Enterprise-grade compliance management powered by AI, real-time analytics and 3D dashboards.
            </p>
          </div>
        </motion.div>

        {/* Right – Form */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotateY: -20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
          className="gradient-border p-8 rounded-3xl backdrop-blur"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex flex-col items-center mb-6">
            <motion.div
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-glow-brand glow-pulse"
            >
              <ShieldCheck size={30} className="text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-white mt-4">Welcome Back</h1>
            <p className="text-sm text-slate-400">Sign in to your compliance workspace</p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm text-slate-300 font-medium">Email</label>
              <div className="relative mt-1.5">
                <Mail size={16} className="absolute left-3 top-3 text-slate-500" />
                <input
                  type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full pl-10 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-slate-300 font-medium">Password</label>
              <div className="relative mt-1.5">
                <Lock size={16} className="absolute left-3 top-3 text-slate-500" />
                <input
                  type="password" required value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition"
                />
              </div>
            </div>

            {error && <motion.p initial={{ x: -10 }} animate={{ x: 0 }} className="text-xs text-rose-400">{error}</motion.p>}

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(139,92,246,0.6)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-brand-600 to-purple-600 text-white py-3 rounded-xl text-sm font-semibold shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2"
            >
              Sign In <ArrowRight size={16} />
            </motion.button>
          </form>

          <p className="text-xs text-center text-slate-400 mt-5">
            New here? <Link to="/register" className="text-brand-400 font-semibold hover:underline">Register organization</Link>
          </p>
          <p className="text-[11px] text-center text-slate-500 mt-2">Demo: admin@acmecorp.com / admin123</p>
        </motion.div>
      </div>
    </div>
  );
}