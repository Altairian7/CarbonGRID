import { Zap, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <footer className={`border-t py-10 px-6 ${isDark ? 'bg-slate-950 border-slate-800/60' : 'bg-white border-slate-200'}`}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className={`w-7 h-7 rounded flex items-center justify-center ${isDark ? 'bg-emerald-500' : 'bg-emerald-600'}`}>
            <Zap size={14} className={isDark ? 'text-slate-900' : 'text-white'} />
          </div>
          <div>
            <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Minus-18 Technologies</div>
            <div className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>dMRV Infrastructure for Indian MSMEs</div>
          </div>
        </div>

        <div className={`flex items-center gap-2 rounded-lg px-4 py-2 ${isDark ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-200'}`}>
          <ShieldCheck size={14} className="text-emerald-500" />
          <span className={`text-xs font-semibold tracking-wide ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>CCTS 2025-26 Compliance Ready</span>
        </div>

        <div className={`text-xs text-center md:text-right ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
          <div>Confidential — Prepared for Bureau of Energy Efficiency</div>
          <div>Ministry of Power, Government of India</div>
        </div>
      </div>
    </footer>
  );
}
