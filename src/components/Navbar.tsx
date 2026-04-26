import { useState, useEffect } from 'react';
import { Zap, Menu, X, Sun, Moon, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'The Crisis', href: '#crisis' },
  { label: 'Hardware', href: '#hardware' },
  { label: 'Deployment', href: '#deployment' },
  { label: 'Trust Logic', href: '#trust' },
  { label: 'Impact', href: '#impact' },
  { label: 'The Ask', href: '#ask' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleDownloadPDF = async () => {
    const html2canvas = (await import('html2canvas')).default;
    const jsPDF = (await import('jspdf')).default;

    const el = document.querySelector('main') as HTMLElement;
    if (!el) return;

    const btn = document.getElementById('pdf-btn');
    btn?.classList.add('pdf-downloading');
    setTimeout(() => btn?.classList.remove('pdf-downloading'), 600);

    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: isDark ? '#0f172a' : '#f8fafc',
      logging: false,
      windowWidth: 1280,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = pdf.internal.pageSize.getHeight();
    const imgW = canvas.width;
    const imgH = canvas.height;
    const ratio = imgW / imgH;
    const scaledW = pdfW;
    const scaledH = scaledW / ratio;
    const totalPages = Math.ceil(scaledH / pdfH);

    for (let i = 0; i < totalPages; i++) {
      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, -(i * pdfH), scaledW, scaledH);
    }

    pdf.save('Minus-18-Pitch-Deck.pdf');
  };

  const navBg = scrolled
    ? isDark
      ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/30'
      : 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-200/50'
    : 'bg-transparent';

  const textColor = isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900';
  const logoAccent = isDark ? 'text-emerald-400' : 'text-emerald-600';
  const ctaBtn = isDark
    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-900'
    : 'bg-emerald-600 hover:bg-emerald-500 text-white';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 group">
          <div className={`w-8 h-8 rounded flex items-center justify-center ${isDark ? 'bg-emerald-500' : 'bg-emerald-600'}`}>
            <Zap size={16} className={isDark ? 'text-slate-900' : 'text-white'} />
          </div>
          <span className={`font-bold text-lg tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Minus<span className={logoAccent}>-18</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={`${textColor} text-sm font-medium transition-colors duration-200`}>
              {l.label}
            </a>
          ))}

          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors duration-200 ${isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            id="pdf-btn"
            onClick={handleDownloadPDF}
            className={`p-2 rounded-lg transition-colors duration-200 ${isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
            aria-label="Download PDF"
          >
            <Download size={18} />
          </button>

          <a href="#ask" className={`ml-1 px-4 py-2 ${ctaBtn} text-sm font-semibold rounded transition-colors duration-200`}>
            Request LOI
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button onClick={toggleTheme} className={`p-2 rounded-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} className={isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className={`md:hidden px-6 pb-6 flex flex-col gap-4 ${isDark ? 'bg-slate-900/98' : 'bg-white/98'} backdrop-blur-md`}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`${textColor} text-sm font-medium transition-colors`}>
              {l.label}
            </a>
          ))}
          <button
            onClick={handleDownloadPDF}
            className={`flex items-center gap-2 text-sm font-medium ${textColor}`}
          >
            <Download size={16} /> Download PDF
          </button>
          <a href="#ask" onClick={() => setOpen(false)} className={`px-4 py-2 ${ctaBtn} text-sm font-semibold rounded text-center`}>
            Request LOI
          </a>
        </div>
      )}
    </nav>
  );
}
