import { motion } from 'framer-motion';
import DataTable from '../components/ui/DataTable';
import ProgressBar from '../components/ui/ProgressBar';
import { useApp } from '../context/AppContext';

export default function Regulations() {
  const { regs } = useApp();

  const columns = [
    { key: 'name', label: 'Regulation', render: r => <span className="font-semibold text-white">{r.name}</span> },
    { key: 'authority', label: 'Authority' },
    { key: 'category', label: 'Category' },
    { key: 'effectiveDate', label: 'Effective' },
    { key: 'mappedChecklists', label: 'Mapped' },
    {
      key: 'coverage', label: 'Coverage',
      render: (r) => <div className="w-40"><ProgressBar value={r.coverage} /></div>
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold gradient-text">Regulatory Requirements</h2>
        <p className="text-sm text-slate-400 mt-1">Track coverage of every applicable regulation</p>
      </div>
      <DataTable columns={columns} data={regs} />
    </motion.div>
  );
}