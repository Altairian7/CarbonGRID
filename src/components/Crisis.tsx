import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, DollarSign, AlertTriangle, Users } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const stats = [
  {
    icon: <Clock size={28} />,
    color: 'text-red-400',
    bg: 'bg-red-500/10 border-red-500/20',
    bgLight: 'bg-red-50 border-red-200',
    value: '420,000',
    unit: 'Years',
    label: 'Audit Paralysis',
    detail:
      "At current manual verification rates, it would take 420,000 years to onboard India's full MSME sector into the carbon market — a logistical impossibility.",
  },
  {
    icon: <DollarSign size={28} />,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    bgLight: 'bg-amber-50 border-amber-200',
    value: '₹15L',
    unit: 'vs ₹80k',
    label: 'Cost Barrier',
    detail:
      'Traditional paperwork and third-party audits cost ₹5–15 Lakh per facility. Yet the maximum annual carbon credit earnings for an MSME are ₹30–80k. The economics are broken.',
  },
  {
    icon: <AlertTriangle size={28} />,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10 border-orange-500/20',
    bgLight: 'bg-orange-50 border-orange-200',
    value: '6-Step',
    unit: 'Process',
    label: 'Inaccessible Framework',
    detail:
      'The current BEE registration process involves 6 manual steps with complex documentation. A cold storage owner in Sonepat has no pathway to participate.',
  },
  {
    icon: <Users size={28} />,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
    bgLight: 'bg-blue-50 border-blue-200',
    value: '63M',
    unit: 'MSMEs',
    label: 'Excluded from CCTS',
    detail:
      "India's 63 million MSMEs account for 30% of national emissions but hold zero carbon market access. Minus-18 bridges this gap with automated, hardware-verified dMRV.",
  },
];

export default function Crisis() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="crisis" className={`py-28 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'}`} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-red-400 text-xs font-semibold tracking-widest uppercase block mb-3">
            The Problem
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            A Market Locked by <br />
            <span className="text-red-500">Systemic Failure</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            India's Carbon Credit Trading Scheme is structurally inaccessible to the very sector it
            must incentivize. Here's the math that proves it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`border rounded-xl p-7 ${isDark ? s.bg : s.bgLight}`}
            >
              <div className={`mb-5 ${s.color}`}>{s.icon}</div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className={`text-4xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.value}</span>
                <span className={`text-lg font-semibold ${s.color}`}>{s.unit}</span>
              </div>
              <div className={`font-bold text-lg mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.label}</div>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{s.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className={`mt-14 p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 ${isDark ? 'bg-slate-800/50 border border-slate-700/50' : 'bg-slate-100 border border-slate-200'}`}
        >
          <div className="text-center md:text-left">
            <div className={`text-sm uppercase tracking-widest mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>The Equation</div>
            <div className={`font-bold text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              High Verification Cost + Low MSME Return = Zero Participation
            </div>
          </div>
          <div className="shrink-0 px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <div className="text-emerald-500 text-xs uppercase tracking-widest font-semibold mb-1">
              Minus-18 Solution
            </div>
            <div className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>₹0 Audit Cost</div>
            <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Hardware-automated dMRV</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
