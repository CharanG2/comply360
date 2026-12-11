import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ShieldCheck, AlertTriangle, CalendarCheck, Wrench } from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line
} from 'recharts';
import KpiCard from '../components/ui/KpiCard';
import ProgressBar from '../components/ui/ProgressBar';
import StatusBadge from '../components/ui/StatusBadge';
import TiltCard from '../components/3d/TiltCard';
import { useApp } from '../context/AppContext';

const severityColors = {
  Critical: '#f43f5e',
  High: '#f97316',
  Medium: '#f59e0b',
  Low: '#64748b'
};

export default function Dashboard() {
  const { stats, trend, depts, risks, audits, actions } = useApp();
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const riskChart = ['Critical', 'High', 'Medium', 'Low'].map(sev => ({
    name: sev,
    value: risks.filter(r => r.severity === sev).length
  }));
  const deptChart = depts.map(d => ({ name: d.name.split(' ')[0], score: d.complianceScore }));

  return (
    <div ref={ref} className="space-y-6">
      {/* Header */}
      <motion.div style={{ y }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-3xl font-bold gradient-text">Compliance Dashboard</h1>
        <p className="text-sm text-slate-400 mt-1">Real-time overview of your organization's compliance posture</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Overall Compliance" value={stats.overallCompliance} suffix="%" icon={ShieldCheck} tone="green" subtitle="↑ 3% this month" />
        <KpiCard title="Open Risks" value={stats.openRisks} icon={AlertTriangle} tone="red" subtitle="2 critical" />
        <KpiCard title="Pending Audits" value={stats.pendingAudits} icon={CalendarCheck} tone="amber" subtitle="Next: Jan 20" />
        <KpiCard title="Overdue Actions" value={stats.overdueActions} icon={Wrench} tone="brand" subtitle="Needs attention" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2"
        >
          <TiltCard className="glass rounded-2xl p-5 ring-1 ring-white/5">
            <h3 className="font-bold text-white mb-3">Compliance Progress by Department</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={deptChart}>
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e2044" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0f1224', border: '1px solid #1e2044', borderRadius: 12, color: '#fff' }} />
                <Bar dataKey="score" fill="url(#barGrad)" radius={[8, 8, 0, 0]} animationDuration={1400} />
              </BarChart>
            </ResponsiveContainer>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <TiltCard className="glass rounded-2xl p-5 ring-1 ring-white/5">
            <h3 className="font-bold text-white mb-3">Risk Distribution</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={riskChart} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={4} animationDuration={1400}>
                  {riskChart.map((entry) => (
                    <Cell key={entry.name} fill={severityColors[entry.name]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f1224', border: '1px solid #1e2044', borderRadius: 12, color: '#fff' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </TiltCard>
        </motion.div>
      </div>

      {/* Trend + Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <TiltCard className="glass rounded-2xl p-5 ring-1 ring-white/5">
            <h3 className="font-bold text-white mb-3">Compliance Trend</h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={trend}>
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e2044" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0f1224', border: '1px solid #1e2044', borderRadius: 12, color: '#fff' }} />
                <Line type="monotone" dataKey="score" stroke="url(#lineGrad)" strokeWidth={3} dot={{ r: 4, fill: '#818cf8' }} animationDuration={1600} />
              </LineChart>
            </ResponsiveContainer>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <TiltCard className="glass rounded-2xl p-5 ring-1 ring-white/5 h-full">
            <h3 className="font-bold text-white mb-4">Audit Timeline</h3>
            <div className="relative space-y-3 pl-4">
              <div className="absolute left-1 top-2 bottom-2 w-0.5 bg-gradient-to-b from-brand-400 to-purple-500" />
              {audits.slice(0, 5).map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex items-start gap-3"
                >
                  <div className="absolute -left-3.5 mt-1.5 w-3 h-3 rounded-full bg-brand-500 ring-4 ring-brand-500/20 shrink-0 animate-pulse" />
                  <div className="flex-1 border-b border-white/5 pb-2 pl-3">
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-sm font-medium text-white">{a.title}</p>
                      <StatusBadge status={a.status} />
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{a.scheduledDate} · {a.type} · {a.auditor}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Dept progress + Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <TiltCard className="glass rounded-2xl p-5 ring-1 ring-white/5">
            <h3 className="font-bold text-white mb-4">Department Compliance</h3>
            <div className="space-y-4">
              {depts.map((d, i) => (
                <div key={d.id}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-300">{d.name}</span>
                    <span className="text-slate-400 font-semibold">{d.complianceScore}%</span>
                  </div>
                  <ProgressBar value={d.complianceScore} showLabel={false} delay={i * 0.1} />
                </div>
              ))}
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <TiltCard className="glass rounded-2xl p-5 ring-1 ring-white/5 h-full">
            <h3 className="font-bold text-white mb-4">Open Corrective Actions</h3>
            <div className="space-y-3">
              {actions.filter(a => a.status !== 'Verified' && a.status !== 'Resolved').slice(0, 5).map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start justify-between border-b border-white/5 pb-2 gap-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{a.title}</p>
                    <p className="text-xs text-slate-400">Owner: {a.owner} · Due {a.dueDate}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </div>
  );
}