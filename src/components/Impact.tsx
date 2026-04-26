import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Line,
} from 'recharts';
import { TrendingUp, IndianRupee, Leaf, Building2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const energyData = [
  { month: 'Jan', before: 28400, after: 22800 },
  { month: 'Feb', before: 29100, after: 23200 },
  { month: 'Mar', before: 31200, after: 24600 },
  { month: 'Apr', before: 30800, after: 24100 },
  { month: 'May', before: 33500, after: 26000 },
  { month: 'Jun', before: 35200, after: 27100 },
  { month: 'Jul', before: 34800, after: 26800 },
  { month: 'Aug', before: 33200, after: 25400 },
  { month: 'Sep', before: 31800, after: 24200 },
  { month: 'Oct', before: 30100, after: 23400 },
  { month: 'Nov', before: 28900, after: 22600 },
  { month: 'Dec', before: 29600, after: 23100 },
];

const cccData = [
  { month: 'M1', units: 12, revenue: 1.1 },
  { month: 'M2', units: 28, revenue: 2.5 },
  { month: 'M3', units: 45, revenue: 4.0 },
  { month: 'M4', units: 58, revenue: 5.2 },
  { month: 'M5', units: 72, revenue: 6.5 },
  { month: 'M6', units: 85, revenue: 7.6 },
  { month: 'M7', units: 92, revenue: 8.3 },
  { month: 'M8', units: 100, revenue: 9.0 },
];

export default function Impact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const tooltipStyle = {
    backgroundColor: isDark ? '#1e293b' : '#ffffff',
    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
    borderRadius: '8px',
    color: isDark ? '#f1f5f9' : '#1e293b',
    fontSize: '12px',
  };

  const gridStroke = isDark ? '#1e293b' : '#e2e8f0';
  const tickFill = isDark ? '#64748b' : '#94a3b8';
  const cardBg = isDark ? 'bg-slate-800/50 border-slate-700/50' : 'bg-white border-slate-200 shadow-sm';
  const kpiBg = isDark ? 'bg-slate-800/50 border-slate-700/50' : 'bg-white border-slate-200 shadow-sm';

  return (
    <section id="impact" className={`py-28 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'}`} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-500 text-xs font-semibold tracking-widest uppercase block mb-3">
            Verified Impact & ROI
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            The Economics of Efficiency
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Real data from 120 HP compressor deployments. Live telemetry-simulated charts showing
            the energy gains, credit accrual, and financial returns at scale.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { icon: <TrendingUp size={18} />, value: '15-25%', label: 'Energy Efficiency Gain', color: 'text-emerald-500' },
            { icon: <IndianRupee size={18} />, value: '₹9.32L', label: 'MSME Annual Benefit', color: 'text-blue-500' },
            { icon: <Building2 size={18} />, value: '₹31.08 Cr', label: 'Platform Revenue (2,000 units)', color: 'text-amber-500' },
            { icon: <Leaf size={18} />, value: '4.8 tCO₂', label: 'Avg Annual Reduction / Unit', color: 'text-teal-500' },
          ].map((k) => (
            <div key={k.label} className={`rounded-xl p-5 ${kpiBg}`}>
              <div className={`mb-2 ${k.color}`}>{k.icon}</div>
              <div className={`text-2xl font-extrabold mb-1 ${k.color}`}>{k.value}</div>
              <div className={`text-xs leading-snug ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{k.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`rounded-xl p-6 ${cardBg}`}
          >
            <div className={`mb-1 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Energy Consumption: Before vs. After</div>
            <div className={`text-xs mb-5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>120 HP Compressor Load (kWh/month)</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={energyData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" tick={{ fill: tickFill, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: tickFill, fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12, color: isDark ? '#94a3b8' : '#64748b' }} />
                <Area type="monotone" dataKey="before" name="Before (kWh)" stroke="#ef4444" fill="url(#colorBefore)" strokeWidth={2} />
                <Area type="monotone" dataKey="after" name="After (kWh)" stroke="#10b981" fill="url(#colorAfter)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`rounded-xl p-6 ${cardBg}`}
          >
            <div className={`mb-1 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Carbon Credit Certificate Accrual</div>
            <div className={`text-xs mb-5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>100-Unit Cluster — Monthly Onboarding Ramp</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={cccData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" tick={{ fill: tickFill, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fill: tickFill, fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: tickFill, fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12, color: isDark ? '#94a3b8' : '#64748b' }} />
                <Bar yAxisId="left" dataKey="units" name="Units Onboarded" fill="#3b82f6" radius={[3, 3, 0, 0]} opacity={0.8} />
                <Line yAxisId="right" type="monotone" dataKey="revenue" name="Revenue (₹Cr)" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 3 }} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`rounded-xl p-6 ${cardBg}`}
          >
            <div className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>MSME Unit Economics</div>
            <div className={`text-xs mb-5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Per cold storage facility, per year</div>
            <div className="space-y-3">
              {[
                { label: 'Energy Cost Savings (20% avg)', value: '₹6.80L', color: 'text-emerald-500' },
                { label: 'Carbon Credit Revenue (CCC)', value: '₹2.40L', color: 'text-blue-500' },
                { label: 'Avoided Compliance Penalties', value: '₹0.12L', color: 'text-teal-500' },
                { label: 'Hardware Amortization (5yr)', value: '−₹0.00L', color: isDark ? 'text-slate-500' : 'text-slate-400' },
              ].map((r) => (
                <div key={r.label} className={`flex justify-between items-center py-2 border-b last:border-0 ${isDark ? 'border-slate-700/40' : 'border-slate-200'}`}>
                  <span className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{r.label}</span>
                  <span className={`font-bold text-sm ${r.color}`}>{r.value}</span>
                </div>
              ))}
              <div className={`flex justify-between items-center pt-3 border-t ${isDark ? 'border-emerald-500/30' : 'border-emerald-200'}`}>
                <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Net Annual Benefit</span>
                <span className="text-emerald-500 font-extrabold text-lg">₹9.32L</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className={`rounded-xl p-6 ${cardBg}`}
          >
            <div className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Platform Revenue Model</div>
            <div className={`text-xs mb-5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>At 2,000 unit scale — Year 3 projection</div>

            <div className="mb-5">
              <div className={`flex justify-between text-xs mb-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                <span>Revenue Split</span>
                <span>Total Pool: ₹345.6 Cr</span>
              </div>
              <div className="h-6 rounded-lg overflow-hidden flex">
                <div className="bg-blue-500 h-full flex items-center justify-center text-white text-xs font-bold" style={{ width: '10%' }}>
                  10%
                </div>
                <div className="bg-emerald-500 h-full flex-1 flex items-center justify-center text-slate-900 text-xs font-bold">
                  90% MSME Payout
                </div>
              </div>
              <div className="flex justify-between text-xs mt-1">
                <span className="text-blue-500">Platform: ₹34.56 Cr</span>
                <span className="text-emerald-500">MSMEs: ₹311.04 Cr</span>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: 'Total Units (Year 3)', value: '2,000', color: isDark ? 'text-white' : 'text-slate-900' },
                { label: 'Avg Revenue per Unit', value: '₹17.28L', color: isDark ? 'text-slate-300' : 'text-slate-600' },
                { label: '10% Platform Commission', value: '₹31.08 Cr', color: 'text-blue-500' },
                { label: '90% MSME Direct Payout', value: '₹279.7 Cr', color: 'text-emerald-500' },
              ].map((r) => (
                <div key={r.label} className={`flex justify-between items-center py-2 border-b last:border-0 ${isDark ? 'border-slate-700/40' : 'border-slate-200'}`}>
                  <span className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{r.label}</span>
                  <span className={`font-bold text-sm ${r.color}`}>{r.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
