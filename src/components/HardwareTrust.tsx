import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Shield, Wifi, Zap, Clock, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const specs = [
  {
    icon: <Cpu size={20} />,
    color: 'text-blue-400',
    border: 'border-blue-500/30',
    bg: 'bg-blue-500/5',
    bgLight: 'bg-blue-50',
    borderLight: 'border-blue-200',
    name: 'ESP32-S3',
    role: 'Compute Core',
    detail: 'Dual-core Xtensa LX7 @ 240MHz. Handles real-time sensor fusion, cryptographic operations, and LTE packet formation simultaneously.',
  },
  {
    icon: <Wifi size={20} />,
    color: 'text-emerald-400',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/5',
    bgLight: 'bg-emerald-50',
    borderLight: 'border-emerald-200',
    name: 'A7672S',
    role: '4G LTE Modem',
    detail: 'Cat-1 LTE with 2G fallback. Ensures sub-30-second data transmission from remote industrial sites to the Minus-18 cloud ledger.',
  },
  {
    icon: <Shield size={20} />,
    color: 'text-amber-400',
    border: 'border-amber-500/30',
    bg: 'bg-amber-500/5',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-200',
    name: 'ATECC608A',
    role: 'Hardware Security Chip',
    detail: 'Cryptographic co-processor providing edge-level SHA-256 signing. Each data packet is hardware-bound — no software spoofing possible.',
  },
  {
    icon: <Zap size={20} />,
    color: 'text-orange-400',
    border: 'border-orange-500/30',
    bg: 'bg-orange-500/5',
    bgLight: 'bg-orange-50',
    borderLight: 'border-orange-200',
    name: 'SCT-013-000',
    role: 'CT Clamp Sensor',
    detail: 'Non-invasive split-core current transformer. Clips directly onto the live cable — measures true RMS current without breaking the circuit.',
  },
];

const advantages = [
  { icon: <Clock size={16} />, text: '45-minute installation' },
  { icon: <CheckCircle2 size={16} />, text: 'Zero production shutdown' },
  { icon: <Shield size={16} />, text: 'IP65 enclosure rated' },
  { icon: <Wifi size={16} />, text: '15-min sampling intervals' },
];

export default function HardwareTrust() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="hardware" className={`py-28 px-6 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 text-xs font-semibold tracking-widest uppercase block mb-3">
            Hardware Trust Layer
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            The Minus-18 Node
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Trust starts at the edge. Our purpose-built IoT node captures, signs, and transmits
            energy data before it can be manipulated — creating an unbreakable chain of custody.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="grid sm:grid-cols-2 gap-4">
            {specs.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`border rounded-xl p-5 ${isDark ? `${s.border} ${s.bg}` : `${s.borderLight} ${s.bgLight}`}`}
              >
                <div className={`mb-3 ${s.color}`}>{s.icon}</div>
                <div className={`font-bold text-base mb-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.name}</div>
                <div className={`text-xs font-semibold mb-3 ${s.color}`}>{s.role}</div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{s.detail}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`rounded-2xl p-8 ${isDark ? 'bg-slate-800/50 border border-slate-700/50' : 'bg-white border border-slate-200 shadow-sm'}`}
          >
            <div className="text-center mb-6">
              <div className={`inline-block rounded-xl p-6 relative ${isDark ? 'bg-slate-900 border border-slate-600' : 'bg-slate-100 border border-slate-300'}`}>
                <div className={`text-xs tracking-widest uppercase mb-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Minus-18 Node v2.1</div>

                <div className={`w-24 h-24 mx-auto rounded-lg flex flex-col items-center justify-center mb-4 relative ${isDark ? 'bg-slate-700 border-2 border-blue-500/50' : 'bg-white border-2 border-blue-300'}`}>
                  <Cpu size={28} className="text-blue-500" />
                  <span className={`text-xs font-bold mt-1 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>ESP32-S3</span>
                  <span className="absolute inset-0 rounded-lg border-2 border-blue-400/30 animate-ping" />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className={`rounded p-2 text-center ${isDark ? 'bg-slate-800 border border-amber-500/30' : 'bg-amber-50 border border-amber-200'}`}>
                    <Shield size={14} className="text-amber-500 mx-auto mb-1" />
                    <div className={`text-xs font-semibold ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>608A</div>
                    <div className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>Secure</div>
                  </div>
                  <div className={`rounded p-2 text-center ${isDark ? 'bg-slate-800 border border-emerald-500/30' : 'bg-emerald-50 border border-emerald-200'}`}>
                    <Wifi size={14} className="text-emerald-500 mx-auto mb-1" />
                    <div className={`text-xs font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>A7672S</div>
                    <div className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>4G LTE</div>
                  </div>
                  <div className={`rounded p-2 text-center ${isDark ? 'bg-slate-800 border border-orange-500/30' : 'bg-orange-50 border border-orange-200'}`}>
                    <Zap size={14} className="text-orange-500 mx-auto mb-1" />
                    <div className={`text-xs font-semibold ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>SCT-013</div>
                    <div className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>CT Clamp</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`border-t pt-6 ${isDark ? 'border-slate-700/50' : 'border-slate-200'}`}>
              <div className={`text-xs uppercase tracking-widest font-semibold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Operational Advantages
              </div>
              <div className="grid grid-cols-2 gap-3">
                {advantages.map((a) => (
                  <div key={a.text} className="flex items-center gap-2">
                    <span className="text-emerald-500">{a.icon}</span>
                    <span className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{a.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`mt-6 flex items-center gap-2 rounded-lg px-4 py-3 ${isDark ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-200'}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className={`text-sm font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>Live telemetry active</span>
              <span className={`ml-auto text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>15-min intervals</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
