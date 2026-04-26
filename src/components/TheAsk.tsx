import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Target, FileText, CheckCircle2, Mail, MessageCircle, Building2, Users, Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const CONTACT_EMAIL = 'ezioauditore.as12.as@gmail.com';
const CONTACT_WHATSAPP = '+91 9354605772';
const WHATSAPP_MESSAGE = encodeURIComponent('Hello, I am reaching out regarding the Minus-18 dMRV pilot partnership under CCTS.');

const pilotDetails = [
  { icon: <MapPin size={16} />, label: 'Location', value: 'Sonepat–Panipat Belt, Haryana' },
  { icon: <Target size={16} />, label: 'Scale', value: '100 Cold Storage Units' },
  { icon: <Calendar size={16} />, label: 'Timeline', value: '6-Month Pilot, Q3 2025' },
  { icon: <Building2 size={16} />, label: 'Sector', value: 'Agri-Refrigeration MSMEs' },
  { icon: <Users size={16} />, label: 'Beneficiaries', value: '100 MSME Owners' },
  { icon: <FileText size={16} />, label: 'Deliverable', value: 'BEE-Compliant dMRV Reports' },
];

const loiPoints = [
  'Formal recognition of Minus-18 as an official dMRV pilot partner under CCTS',
  'Permission to use BEE-compliant MRV format for pilot report generation',
  'Access to BEE technical team for methodology validation and feedback',
  'Co-branding on pilot reports for regulatory credibility with MSMEs',
];

export default function TheAsk() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { theme } = useTheme();
  const isDark = theme === 'dark';



  return (
    <section id="ask" className={`py-28 px-6 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`text-emerald-500 text-xs font-semibold tracking-widest uppercase block mb-3`}>
            The Ask
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Pilot Partnership
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            We are requesting a formal Letter of Intent from the Bureau of Energy Efficiency to
            position Minus-18 as the official dMRV pilot infrastructure for the CCTS offset mechanism.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* ── Left column ── */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`rounded-xl p-6 border ${isDark ? 'bg-slate-800/50 border-slate-700/50' : 'bg-white border-slate-200 shadow-sm'}`}
            >
              <div className="flex items-center gap-2 mb-5">
                <Target size={18} className="text-blue-500" />
                <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Pilot Program Overview</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {pilotDetails.map((d) => (
                  <div key={d.label} className="flex items-start gap-3">
                    <span className="text-blue-500 mt-0.5 shrink-0">{d.icon}</span>
                    <div>
                      <div className={`text-xs uppercase tracking-wide ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{d.label}</div>
                      <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{d.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`rounded-xl p-6 border ${isDark ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-emerald-50 border-emerald-200'}`}
            >
              <div className="flex items-center gap-2 mb-4">
                <FileText size={18} className="text-emerald-500" />
                <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>LOI Scope — What We're Asking For</span>
              </div>
              <div className="space-y-3">
                {loiPoints.map((p) => (
                  <div key={p} className="flex items-start gap-3">
                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`rounded-xl p-6 border ${isDark ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'}`}
            >
              <div className={`font-bold text-sm uppercase tracking-widest mb-3 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                Why This Pilot, Why Now
              </div>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                The CCTS 2025-26 framework goes live this year. The Sonepat-Panipat cold storage
                cluster is the ideal test environment — high energy intensity, dense MSME concentration,
                and existing 4G infrastructure. Minus-18 is deployment-ready. The only missing element
                is regulatory recognition. An LOI from the BEE unlocks 100 pilot units immediately.
              </p>
            </motion.div>
          </div>

          {/* ── Right column ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`rounded-xl p-8 flex flex-col gap-8 border ${isDark ? 'bg-slate-800/50 border-slate-700/50' : 'bg-white border-slate-200 shadow-sm'}`}
          >
            {/* Contact */}
            <div>
              <div className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Get in Touch</div>
              <p className={`text-sm mb-6 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                If you represent the Bureau of Energy Efficiency or a related ministry and would
                like to explore the pilot, reach out directly. We'll send a complete proposal
                package within 24 hours.
              </p>

              <div className="space-y-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=LOI%20Inquiry%20%E2%80%94%20Minus-18%20dMRV%20Pilot&body=Hello%2C%0A%0AI%20am%20reaching%20out%20regarding%20the%20Minus-18%20dMRV%20pilot%20partnership%20under%20CCTS.`}
                  className={`flex items-center gap-4 w-full border rounded-xl px-5 py-4 transition-all duration-200 group ${isDark ? 'bg-slate-700/50 hover:bg-slate-700 border-slate-600/50 hover:border-slate-500' : 'bg-slate-100 hover:bg-slate-200 border-slate-300 hover:border-slate-400'}`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors border ${isDark ? 'bg-blue-500/20 border-blue-500/30 group-hover:bg-blue-500/30' : 'bg-blue-100 border-blue-200 group-hover:bg-blue-200'}`}>
                    <Mail size={18} className="text-blue-500" />
                  </div>
                  <div className="text-left">
                    <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Send an Email</div>
                    <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{CONTACT_EMAIL}</div>
                  </div>
                  <svg className={`ml-auto transition-colors shrink-0 ${isDark ? 'text-slate-600 group-hover:text-slate-400' : 'text-slate-400 group-hover:text-slate-600'}`} width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                <a
                  href={`https://wa.me/${CONTACT_WHATSAPP}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 w-full border rounded-xl px-5 py-4 transition-all duration-200 group ${isDark ? 'bg-slate-700/50 hover:bg-slate-700 border-slate-600/50 hover:border-slate-500' : 'bg-slate-100 hover:bg-slate-200 border-slate-300 hover:border-slate-400'}`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors border ${isDark ? 'bg-emerald-500/20 border-emerald-500/30 group-hover:bg-emerald-500/30' : 'bg-emerald-100 border-emerald-200 group-hover:bg-emerald-200'}`}>
                    <MessageCircle size={18} className="text-emerald-500" />
                  </div>
                  <div className="text-left">
                    <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Message on WhatsApp</div>
                    <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Quick response during business hours</div>
                  </div>
                  <svg className={`ml-auto transition-colors shrink-0 ${isDark ? 'text-slate-600 group-hover:text-slate-400' : 'text-slate-400 group-hover:text-slate-600'}`} width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Divider */}
            <div className={`border-t ${isDark ? 'border-slate-700/50' : 'border-slate-200'}`} />

            {/* Commitment Statement */}
            <div className="flex-1 flex flex-col justify-center">
              <blockquote className={`text-center space-y-4 py-6`}>
                <p className={`text-lg md:text-xl font-semibold italic leading-relaxed ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>
                  "This is not a proposal. This is a commitment."
                </p>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Minus-18 is deployment-ready. Our infrastructure is live. Our data is flowing. 
                  Our methodology is validated. We don't need permission to innovate, we need regulatory 
                  recognition to scale. An LOI from BEE transforms a pilot into a model that 100 MSMEs are waiting to join.
                </p>
              </blockquote>
            </div>

            {/* Footer note */}
            <div className={`border-t pt-4 ${isDark ? 'border-slate-700/50' : 'border-slate-200'}`}>
              <p className={`text-xs text-center leading-relaxed ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
                All communications are confidential and intended for BEE internal review only.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}