import { motion } from 'framer-motion';

export default function DataTable({ columns, data, emptyMessage = 'No records found' }) {
  if (!data.length) {
    return <p className="text-center text-slate-500 py-8">{emptyMessage}</p>;
  }
  return (
    <div className="overflow-x-auto rounded-2xl glass ring-1 ring-white/5 shadow-3d">
      <table className="w-full text-sm">
        <thead className="bg-white/5 text-slate-400">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="border-t border-white/5 hover:bg-white/5 transition-colors"
            >
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-slate-300">
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}