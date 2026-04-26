import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Hash, Database, FileCheck, ArrowDown, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const steps = [
  {
    step: '01',
    icon: <Cpu size={24} />,
    color: 'text-orange-500',
    border: 'border-orange-500/40',
    bg: 'bg-orange-500/10',
    bgLight: 'bg-orange-50',
    borderLight: 'border-orange-200',
    glow: 'shadow-orange-500/20',
    label: 'Edge Sampling',
    tag: 'Every 15 minutes',
    tagColor: 'bg-orange-500/20 text-orange-300',
    tagColorLight: 'bg-orange-100 text-orange-700',
    points: [
      'SCT-013 measures true RMS current across all 3 phases',
      'ESP32-S3 computes kWh delta and power factor',
      'Timestamp anchored to GPS-synced NTP server',
      'Raw payload: voltage, current, kWh, PF, temperature',
    ],
  },
  {
    step: '02',
    icon: <Hash size={24} />,
    color: 'text-amber-500',
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-200',
    glow: 'shadow-amber-500/20',
    label: 'Cryptographic Validation',
    tag: 'SHA-256 + ECDSA',
    tagColor: 'bg-amber-500/20 text-amber-300',
    tagColorLight: 'bg-amber-100 text-amber-700',
    points: [
      'ATECC608A computes SHA-256 hash of the data payload',
      'Hardware signs hash with device-unique ECDSA private key',
      'Signature bound to device serial — cannot be replicated',
      'Packet: {data, hash, signature, device_id, timestamp}',
    ],
  },
  {
    step: '03',
    icon: <Database size={24} />,
    color: 'text-blue-500',
    border: 'border-blue-500/40',
    bg: 'bg-blue-500/10',
    bgLight: 'bg-blue-50',
    borderLight: 'border-blue-200',
    glow: 'shadow-blue-500/20',
    label: 'Immutable Ledger',
    tag: 'AWS QLDB-style Journal',
    tagColor: 'bg-blue-500/20 text-blue-300',
    tagColorLight: 'bg-blue-100 text-blue-700',
    points: [
      'Validated packets ingested into append-only journal',
      'Each record hashed and chained to previous entry',
      'No DELETE or UPDATE operations permitted — ever',
      'Cryptographic digest published to public blockchain anchor',
    ],
  },
  {
    step: '04',
    icon: <FileCheck size={24} />,
    color: 'text-emerald-500',
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/10',
    bgLight: 'bg-emerald-50',
    borderLight: 'border-emerald-200',
    glow: 'shadow-emerald-500/20',
    label: 'MRV Report Generation',
    tag: '4 days, not 3 weeks',
    tagColor: 'bg-emerald-500/20 text-emerald-300',
    tagColorLight: 'bg-emerald-100 text-emerald-700',
    points: [
      'Automated aggregation of 2,880 readings per reporting period',
      'BEE-format MRV report generated with full audit trail',
      'Third-party verifier accesses cryptographic proof, not raw data',
      'Carbon Credit Certificate (CCC) issued digitally',
    ],
  },
];

export default function TrustLogic() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="trust" className={`py-28 px-6 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`} ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase block mb-3">
            The Logic of Trust
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Data Flow Architecture
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Every joule of energy measured creates a cryptographically verifiable, legally
            defensible record — automatically, without human intervention.
          </p>
        </motion.div>

        <div className="relative">
          <div className={`absolute left-8 top-12 bottom-12 w-px hidden md:block ${isDark ? 'bg-gradient-to-b from-orange-500/40 via-blue-500/40 to-emerald-500/40' : 'bg-gradient-to-b from-orange-300 via-blue-300 to-emerald-300'}`} />

          <div className="space-y-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative md:pl-20 border rounded-xl p-6 ${isDark ? `${s.border} ${s.bg}` : `${s.borderLight} ${s.bgLight}`} shadow-lg ${s.glow}`}
              >
                <div className={`hidden md:flex absolute left-4 top-7 w-8 h-8 rounded-full items-center justify-center border-2 ${isDark ? `${s.border} bg-slate-900` : `${s.borderLight} bg-white`} ${s.color} text-xs font-bold z-10`}>
                  {s.step}
                </div>

                <div className="flex flex-wrap items-start gap-4 mb-4">
                  <div className={`${s.color}`}>{s.icon}</div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className={`font-bold text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.label}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded font-semibold ${isDark ? s.tagColor : s.tagColorLight}`}>
                        {s.tag}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className={`${s.color} mt-0.5 shrink-0`} />
                      <span className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className={`mt-10 p-6 rounded-xl text-center border ${isDark ? 'bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-500/30' : 'bg-gradient-to-r from-emerald-100 to-blue-100 border-emerald-300'}`}
        >
          <ArrowDown size={20} className={`${isDark ? 'text-emerald-500' : 'text-emerald-600'} mx-auto mb-3`} />
          <div className={`font-bold text-xl mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Result: BEE-Compliant MRV in 4 Days
          </div>
          <p className={`text-sm max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Versus the current 3-week manual process — a 5x speed improvement that makes quarterly
            reporting operationally trivial for MSMEs and verifiers alike.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
