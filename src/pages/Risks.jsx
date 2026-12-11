import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import MagneticButton from '../components/3d/MagneticButton';
import TiltCard from '../components/3d/TiltCard';
import { useApp } from '../context/AppContext';

const riskColor = (score) => {
  if (score >= 16) return 'from-rose-500 to-red-600 shadow-rose-500/40';
  if (score >= 10) return 'from-orange-500 to-red-500 shadow-orange-500/40';
  if (score >= 5) return 'from-amber-400 to-orange-500 shadow-amber-500/40';
  return 'from-slate-500 to-slate-600 shadow-slate-500/40';
};

export default function Risks() {
  const { risks, addRisk } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', department: '', likelihood: 3, impact: 3, mitigation: '' });

  const submit = (e) => {
    e.preventDefault();
    const score = form.likelihood * form.impact;
    const severity = score >= 16 ? 'Critical' : score >= 10 ? 'High' : score >= 5 ? 'Medium' : 'Low';
    addRisk({ ...form, likelihood: +form.likelihood, impact: +form.impact, score, severity, status: 'Open' });
    setOpen(false);
    setForm({ title: '', department: '', likelihood: 3, impact: 3, mitigation: '' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold gradient-text">Risk Assessment</h2>
          <p className="text-sm text-slate-400 mt-1">Likelihood × Impact matrix with auto-severity</p>
        </div>
        <MagneticButton
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-purple-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium shadow-glow-brand"
        >
          <Plus size={16} /> Add Risk
        </MagneticButton>
      </div>

      <TiltCard intensity={4} className="glass rounded-2xl ring-1 ring-white/5 shadow-3d overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/5 text-slate-400">
            <tr>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider">Risk</th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider">Department</th>
              <th className="px-4 py-3 text-xs uppercase tracking-wider">L</th>
              <th className="px-4 py-3 text-xs uppercase tracking-wider">I</th>
              <th className="px-4 py-3 text-xs uppercase tracking-wider">Score</th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider">Severity</th>
              <th className="text-left px-4 py-3 text-xs uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((r, i) => (
              <motion.tr
                key={r.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="border-t border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="px-4 py-3 font-medium text-white">{r.title}</td>
                <td className="px-4 py-3 text-slate-300">{r.department}</td>
                <td className="px-4 py-3 text-center text-slate-300">{r.likelihood}</td>
                <td className="px-4 py-3 text-center text-slate-300">{r.impact}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-white text-xs font-bold bg-gradient-to-r ${riskColor(r.score)} shadow-lg`}>
                    {r.score}
                  </span>
                </td>
                <td className="px-4 py-3"><StatusBadge status={r.severity} /></td>
                <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </TiltCard>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Risk">
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-sm text-slate-400">Risk Title</label>
            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50" />
          </div>
          <div>
            <label className="text-sm text-slate-400">Department</label>
            <input required value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-slate-400">Likelihood (1-5)</label>
              <input type="number" min="1" max="5" required value={form.likelihood}
                onChange={e => setForm({ ...form, likelihood: e.target.value })}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50" />
            </div>
            <div>
              <label className="text-sm text-slate-400">Impact (1-5)</label>
              <input type="number" min="1" max="5" required value={form.impact}
                onChange={e => setForm({ ...form, impact: e.target.value })}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50" />
            </div>
          </div>
          <div>
            <label className="text-sm text-slate-400">Mitigation Plan</label>
            <textarea value={form.mitigation} onChange={e => setForm({ ...form, mitigation: e.target.value })}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50" rows={2} />
          </div>
          <button className="w-full bg-gradient-to-r from-brand-600 to-purple-600 text-white py-2.5 rounded-xl mt-2 font-medium hover:opacity-95">
            Save Risk
          </button>
        </form>
      </Modal>
    </motion.div>
  );
}