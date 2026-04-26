import { motion } from 'framer-motion';
import { ShieldCheck, ArrowDown, Cpu, Wifi } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <section
      id="hero"
      className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(rgba(59,130,246,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.4) 1px, transparent 1px)'
            : 'linear-gradient(rgba(59,130,246,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.2) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl pointer-events-none ${isDark ? 'bg-emerald-500/5' : 'bg-emerald-500/10'}`} />
      <div className={`absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none ${isDark ? 'bg-blue-500/5' : 'bg-blue-500/10'}`} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 mb-10"
        >
          <ShieldCheck size={14} className="text-emerald-400" />
          <span className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">
            CCTS 2025-26 Compliance Ready
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className={`text-5xl md:text-7xl font-extrabold leading-none tracking-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}
        >
          Minus
          <span className="text-emerald-500">-18</span>
          <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>:</span>
          <br />
          <span className={isDark ? 'text-white' : 'text-slate-900'}>Digitizing the</span>
          <br />
          <span className="bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
            Indian Carbon Market
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className={`text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}
        >
          A Crypto-Anchored dMRV Infrastructure for India's{' '}
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>63 Million MSMEs</span> — making carbon credit
          verification automated, tamper-proof, and accessible.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <a
            href="#crisis"
            className={`px-7 py-3.5 font-bold rounded transition-all duration-200 text-sm tracking-wide ${isDark ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-900' : 'bg-emerald-600 hover:bg-emerald-500 text-white'}`}
          >
            See the Problem
          </a>
          <a
            href="#ask"
            className={`px-7 py-3.5 border font-semibold rounded transition-all duration-200 text-sm tracking-wide ${isDark ? 'border-blue-500/50 hover:border-blue-400 text-blue-400 hover:text-blue-300' : 'border-blue-500/60 hover:border-blue-400 text-blue-600 hover:text-blue-500'}`}
          >
            Request Pilot LOI
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {[
            { icon: <Cpu size={14} />, label: 'Edge-Signed Data', sub: 'ATECC608A Secure Element' },
            { icon: <ShieldCheck size={14} />, label: 'SHA-256 Anchored', sub: 'On-chain immutability' },
            { icon: <Wifi size={14} />, label: '4G LTE Connected', sub: 'Real-time telemetry' },
          ].map((s) => (
            <div
              key={s.label}
              className={`flex items-center gap-3 border rounded-lg px-4 py-3 ${isDark ? 'bg-slate-800/60 border-slate-700/50' : 'bg-white border-slate-200 shadow-sm'}`}
            >
              <span className="text-blue-500">{s.icon}</span>
              <div className="text-left">
                <div className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.label}</div>
                <div className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{s.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className={`text-xs uppercase tracking-widest ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>Scroll</span>
        <ArrowDown size={16} className={isDark ? 'text-slate-600' : 'text-slate-400'} />
      </motion.div>
    </section>
  );
}
