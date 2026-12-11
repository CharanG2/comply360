import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import MagneticButton from '../components/3d/MagneticButton';
import { useApp } from '../context/AppContext';

export default function Audits() {
  const { audits, addAudit } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', type: 'Internal', auditor: '', scheduledDate: '', scope: '' });

  const columns = [
    { key: 'title', label: 'Audit', render: r => <span className="font-semibold text-white">{r.title}</span> },
    { key: 'type', label: 'Type' },
    { key: 'auditor', label: 'Auditor' },
    { key: 'scope', label: 'Scope' },
    { key: 'scheduledDate', label: 'Date' },
    { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { key: 'findings', label: 'Findings' }
  ];

  const submit = (e) => {
    e.preventDefault();
    addAudit({ ...form, status: 'Scheduled', findings: 0 });
    setOpen(false);
    setForm({ title: '', type: 'Internal', auditor: '', scheduledDate: '', scope: '' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold gradient-text">Audit Scheduling</h2>
          <p className="text-sm text-slate-400 mt-1">Plan, schedule and track all compliance audits</p>
        </div>
        <MagneticButton
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-purple-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium shadow-glow-brand"
        >
          <Plus size={16} /> Schedule Audit
        </MagneticButton>
      </div>

      <DataTable columns={columns} data={audits} />

      <Modal open={open} onClose={() => setOpen(false)} title="Schedule New Audit">
        <form onSubmit={submit} className="space-y-3">
          <Field label="Title" value={form.title} onChange={v => setForm({ ...form, title: v })} />
          <div>
            <label className="text-sm text-slate-400">Type</label>
            <select
              value={form.type}
              onChange={e => setForm({ ...form, type: e.target.value })}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            >
              <option className="bg-dark-panel">Internal</option>
              <option className="bg-dark-panel">External</option>
            </select>
          </div>
          <Field label="Auditor" value={form.auditor} onChange={v => setForm({ ...form, auditor: v })} />
          <Field label="Scheduled Date" type="date" value={form.scheduledDate} onChange={v => setForm({ ...form, scheduledDate: v })} />
          <Field label="Scope" value={form.scope} onChange={v => setForm({ ...form, scope: v })} />
          <button className="w-full bg-gradient-to-r from-brand-600 to-purple-600 text-white py-2.5 rounded-xl mt-2 font-medium hover:opacity-95">
            Schedule
          </button>
        </form>
      </Modal>
    </motion.div>
  );
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="text-sm text-slate-400">{label}</label>
      <input
        type={type} required value={value} onChange={e => onChange(e.target.value)}
        className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition"
      />
    </div>
  );
}