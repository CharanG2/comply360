import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Users, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ParticleField from '../components/3d/ParticleField';

export default function Register() {
  const { registerOrganization } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    orgName: '', industry: 'Information Technology', regNumber: '', address: '', email: '', phone: '',
    adminName: '', adminEmail: '', adminPassword: '',
    departments: ['Human Resources', 'Finance']
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const addDept = (name) => { if (name && !form.departments.includes(name)) setForm(f => ({ ...f, departments: [...f.departments, name] })); };
  const removeDept = (name) => setForm(f => ({ ...f, departments: f.departments.filter(d => d !== name) }));
  const finish = () => { registerOrganization(form); navigate('/'); };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#070812] flex items-center justify-center px-4 py-8">
      <ParticleField />
      <div className="absolute inset-0 bg-gradient-to-br from-[#070812] via-[#0a0c1f] to-[#0f0a2e]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl -top-40 -left-40 animate-float-slow" />
      <div className="absolute w-[400px] h-[400px] bg-brand-600/20 rounded-full blur-3xl -bottom-40 -right-40 animate-float-slow" style={{ animationDelay: '3s' }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 gradient-border w-full max-w-2xl p-8 rounded-3xl backdrop-blur"
      >
        <h1 className="text-2xl font-bold gradient-text">Register Your Organization</h1>
        <p className="text-sm text-slate-400">Step {step} of 3</p>
        <div className="mt-3 h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full shadow-glow-brand"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="mt-6 space-y-3"
          >
            {step === 1 && (
              <>
                <div className="flex items-center gap-2 text-brand-300 font-semibold mb-2"><Building2 size={18} /> Organization Details</div>
                <Input label="Company Name" value={form.orgName} onChange={v => update('orgName', v)} />
                <div>
                  <label className="text-sm text-slate-400">Industry</label>
                  <select
                    value={form.industry} onChange={e => update('industry', e.target.value)}
                    className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                  >
                    <option className="bg-dark-panel">Information Technology</option>
                    <option className="bg-dark-panel">Finance & Banking</option>
                    <option className="bg-dark-panel">Healthcare</option>
                    <option className="bg-dark-panel">Manufacturing</option>
                    <option className="bg-dark-panel">Retail</option>
                    <option className="bg-dark-panel">Legal Services</option>
                  </select>
                </div>
                <Input label="Registration Number" value={form.regNumber} onChange={v => update('regNumber', v)} />
                <Input label="Address" value={form.address} onChange={v => update('address', v)} />
                <div className="grid grid-cols-2 gap-3">
                  <Input label="Company Email" type="email" value={form.email} onChange={v => update('email', v)} />
                  <Input label="Phone" value={form.phone} onChange={v => update('phone', v)} />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex items-center gap-2 text-brand-300 font-semibold mb-2"><Users size={18} /> Admin Account</div>
                <Input label="Your Name" value={form.adminName} onChange={v => update('adminName', v)} />
                <Input label="Email" type="email" value={form.adminEmail} onChange={v => update('adminEmail', v)} />
                <Input label="Password" type="password" value={form.adminPassword} onChange={v => update('adminPassword', v)} />
              </>
            )}

            {step === 3 && (
              <>
                <div className="flex items-center gap-2 text-brand-300 font-semibold mb-2"><CheckCircle2 size={18} /> Initial Departments</div>
                <input
                  placeholder="Type department name and press Enter…"
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addDept(e.target.value.trim()); e.target.value = ''; } }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {form.departments.map(d => (
                    <motion.span
                      key={d} layout initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="flex items-center gap-2 bg-brand-500/15 text-brand-200 text-sm px-3 py-1 rounded-full border border-brand-500/30"
                    >
                      {d}
                      <button onClick={() => removeDept(d)} className="text-brand-300 hover:text-rose-400">×</button>
                    </motion.span>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-6">
          {step > 1 ? (
            <motion.button whileHover={{ x: -3 }} onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-slate-400 text-sm font-medium hover:text-white transition">
              <ArrowLeft size={16} /> Back
            </motion.button>
          ) : <span />}
          {step < 3 ? (
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-purple-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-glow-brand"
            >
              Next <ArrowRight size={16} />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={finish}
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]"
            >
              Create Organization
            </motion.button>
          )}
        </div>

        <p className="text-xs text-center text-slate-400 mt-4">
          Already registered? <Link to="/login" className="text-brand-400 font-semibold hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}

function Input({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="text-sm text-slate-400">{label}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition"
      />
    </div>
  );
}