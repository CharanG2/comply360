import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import ProgressBar from '../components/ui/ProgressBar';
import Modal from '../components/ui/Modal';
import MagneticButton from '../components/3d/MagneticButton';
import { useApp } from '../context/AppContext';

export default function Departments() {
  const { depts, addDepartment } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', head: '', employees: '', complianceScore: 0 });

  const columns = [
    { key: 'name', label: 'Department' },
    { key: 'head', label: 'Head' },
    { key: 'employees', label: 'Employees' },
    {
      key: 'complianceScore', label: 'Compliance',
      render: (r) => <div className="w-40"><ProgressBar value={r.complianceScore} /></div>
    }
  ];

  const submit = (e) => {
    e.preventDefault();
    addDepartment({ ...form, employees: Number(form.employees), complianceScore: Number(form.complianceScore) });
    setOpen(false);
    setForm({ name: '', head: '', employees: '', complianceScore: 0 });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold gradient-text">Departments</h2>
          <p className="text-sm text-slate-400 mt-1">Manage departments and track compliance scores</p>
        </div>
        <MagneticButton
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-purple-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium shadow-glow-brand"
        >
          <Plus size={16} /> Add Department
        </MagneticButton>
      </div>

      <DataTable columns={columns} data={depts} />

      <Modal open={open} onClose={() => setOpen(false)} title="New Department">
        <form onSubmit={submit} className="space-y-3">
          <Input label="Name" value={form.name} onChange={v => setForm({ ...form, name: v })} />
          <Input label="Head" value={form.head} onChange={v => setForm({ ...form, head: v })} />
          <Input label="Employees" type="number" value={form.employees} onChange={v => setForm({ ...form, employees: v })} />
          <Input label="Compliance %" type="number" value={form.complianceScore} onChange={v => setForm({ ...form, complianceScore: v })} />
          <button className="w-full bg-gradient-to-r from-brand-600 to-purple-600 text-white py-2.5 rounded-xl mt-2 font-medium hover:opacity-95 transition">
            Create
          </button>
        </form>
      </Modal>
    </motion.div>
  );
}

function Input({ label, value, onChange, type = 'text' }) {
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