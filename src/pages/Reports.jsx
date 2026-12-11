import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2 } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import TiltCard from '../components/3d/TiltCard';
import MagneticButton from '../components/3d/MagneticButton';
import { useApp } from '../context/AppContext';

const reportTypes = [
  { id: 'compliance', name: 'Compliance Status Report', desc: 'Overall compliance breakdown by department and checklist' },
  { id: 'audit',      name: 'Audit Summary Report',      desc: 'All audits, findings, and their statuses' },
  { id: 'risk',       name: 'Risk Assessment Report',    desc: 'Risk register with severity and mitigation plans' },
  { id: 'gap',        name: 'Compliance Gap Analysis',   desc: 'Non-compliant items and open corrective actions' }
];

export default function Reports() {
  const { org, depts, audits, risks, actions } = useApp();
  const [selected, setSelected] = useState('compliance');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [done, setDone] = useState(false);

  const generate = () => {
    const doc = new jsPDF();
    const report = reportTypes.find(r => r.id === selected);

    doc.setFillColor(30, 27, 75);
    doc.rect(0, 0, 210, 28, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text('Comply360', 14, 14);
    doc.setFontSize(10);
    doc.text(`${org.name} · ${org.industry}`, 14, 22);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.text(report.name, 14, 42);
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 49);
    if (fromDate || toDate) doc.text(`Range: ${fromDate || '…'} → ${toDate || '…'}`, 14, 55);
    if (deptFilter !== 'All Departments') doc.text(`Department: ${deptFilter}`, 14, 61);

    const startY = 70;
    if (selected === 'compliance') {
      autoTable(doc, {
        startY,
        head: [['Department', 'Head', 'Employees', 'Compliance %']],
        body: depts.filter(d => deptFilter === 'All Departments' || d.name === deptFilter)
          .map(d => [d.name, d.head, d.employees, `${d.complianceScore}%`]),
        theme: 'grid',
        headStyles: { fillColor: [79, 70, 229] }
      });
    }
    if (selected === 'audit') {
      autoTable(doc, {
        startY,
        head: [['Audit', 'Type', 'Auditor', 'Scope', 'Date', 'Status', 'Findings']],
        body: audits.map(a => [a.title, a.type, a.auditor, a.scope, a.scheduledDate, a.status, a.findings]),
        theme: 'grid', headStyles: { fillColor: [79, 70, 229] }
      });
    }
    if (selected === 'risk') {
      autoTable(doc, {
        startY,
        head: [['Risk', 'Department', 'L', 'I', 'Score', 'Severity', 'Status']],
        body: risks.map(r => [r.title, r.department, r.likelihood, r.impact, r.score, r.severity, r.status]),
        theme: 'grid', headStyles: { fillColor: [79, 70, 229] }
      });
    }
    if (selected === 'gap') {
      autoTable(doc, {
        startY,
        head: [['Action', 'Owner', 'Department', 'Due Date', 'Priority', 'Status']],
        body: actions.filter(a => a.status !== 'Verified' && a.status !== 'Resolved')
          .map(a => [a.title, a.owner, a.department, a.dueDate, a.priority, a.status]),
        theme: 'grid', headStyles: { fillColor: [79, 70, 229] }
      });
    }

    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(`Comply360 · Confidential · Page ${i} of ${pageCount}`, 14, 290);
    }
    doc.save(`${report.name.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.pdf`);
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold gradient-text">Compliance Reports</h2>
        <p className="text-sm text-slate-400 mt-1">Select, filter and export branded PDF reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportTypes.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <TiltCard intensity={8}>
              <button
                onClick={() => setSelected(r.id)}
                className={`text-left w-full glass rounded-2xl p-5 ring-1 transition ${
                  selected === r.id
                    ? 'ring-brand-500/60 shadow-glow-brand'
                    : 'ring-white/5 hover:ring-brand-500/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${selected === r.id ? 'bg-brand-500/25 text-brand-200' : 'bg-white/5 text-brand-300'}`}>
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{r.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{r.desc}</p>
                  </div>
                </div>
              </button>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <TiltCard intensity={4} className="glass rounded-2xl p-5 ring-1 ring-white/5 shadow-3d">
        <h3 className="font-bold text-white mb-3">Report Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <div>
            <label className="text-xs text-slate-400">From date</label>
            <input
              type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">To date</label>
            <input
              type="date" value={toDate} onChange={e => setToDate(e.target.value)}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">Department</label>
            <select
              value={deptFilter} onChange={e => setDeptFilter(e.target.value)}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            >
              <option className="bg-dark-panel">All Departments</option>
              {depts.map(d => <option key={d.id} className="bg-dark-panel">{d.name}</option>)}
            </select>
          </div>
        </div>
        <MagneticButton
          onClick={generate}
          className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-purple-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-glow-brand"
        >
          {done ? <><CheckCircle2 size={16} /> Downloaded!</> : <><Download size={16} /> Download PDF Report</>}
        </MagneticButton>
      </TiltCard>
    </motion.div>
  );
}