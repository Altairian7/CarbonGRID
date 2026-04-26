import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Thermometer, Zap, Shield, Radio, ArrowRight } from 'lucide-react';

export default function DeploymentModel() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="deployment" className="bg-slate-950 py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 text-xs font-semibold tracking-widest uppercase block mb-3">
            Physical Deployment Model
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Industrial Electrical Room
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A 120 HP refrigeration compressor deployment in Sonepat — showing exactly where data
            is captured, signed, and transmitted.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden border border-slate-700/60"
          style={{ background: 'linear-gradient(135deg, #0f1a2e 0%, #0d1f1a 50%, #0f1a2e 100%)' }}
        >
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(255,255,255,0.1) 30px, rgba(255,255,255,0.1) 31px), repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(255,255,255,0.1) 30px, rgba(255,255,255,0.1) 31px)',
            }}
          />

          <div className="relative p-8 md:p-12">
            {/* -20°C badge */}
            <div className="absolute top-6 right-6 flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-lg px-3 py-2">
              <Thermometer size={14} className="text-blue-400" />
              <span className="text-blue-300 font-bold text-sm">-20°C Zone</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 items-center">
              {/* ── SVG DIAGRAM ── */}
              <div className="relative">
                <svg
                  viewBox="0 0 680 620"
                  className="w-full max-w-xl mx-auto"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Industrial electrical room deployment diagram"
                >
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </marker>
                    <marker id="arrow-sm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </marker>
                  </defs>

                  {/* ── ROOM BOUNDARY ── */}
                  <rect x="28" y="28" width="624" height="480" rx="12" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="6 4" />
                  <text x="42" y="22" fill="#475569" fontSize="11" fontFamily="monospace">Electrical room — Sonepat cold storage facility</text>

                  {/* ══ COMPONENT 1 — 120 HP COMPRESSOR ══ */}
                  <rect x="52" y="80" width="170" height="220" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
                  <text x="137" y="106" textAnchor="middle" dominantBaseline="central" fill="#f1f5f9" fontSize="13" fontWeight="600" fontFamily="sans-serif">120 HP compressor</text>
                  <text x="137" y="124" textAnchor="middle" dominantBaseline="central" fill="#64748b" fontSize="11" fontFamily="sans-serif">Refrigeration unit</text>

                  {/* Motor rings */}
                  <circle cx="137" cy="195" r="52" fill="none" stroke="#334155" strokeWidth="1" />
                  <circle cx="137" cy="195" r="36" fill="#0f172a" stroke="#334155" strokeWidth="0.5" />
                  <circle cx="137" cy="195" r="14" fill="#1e293b" stroke="#475569" strokeWidth="0.5" />
                  <circle cx="137" cy="195" r="5" fill="#475569" />
                  <line x1="137" y1="161" x2="137" y2="181" stroke="#334155" strokeWidth="1" />
                  <line x1="137" y1="209" x2="137" y2="229" stroke="#334155" strokeWidth="1" />
                  <line x1="103" y1="195" x2="123" y2="195" stroke="#334155" strokeWidth="1" />
                  <line x1="151" y1="195" x2="171" y2="195" stroke="#334155" strokeWidth="1" />

                  {/* Status LEDs */}
                  <circle cx="100" cy="268" r="5" fill="#10b981" />
                  <circle cx="118" cy="268" r="5" fill="#10b981" />
                  <circle cx="136" cy="268" r="5" fill="#f59e0b" />
                  <circle cx="154" cy="268" r="5" fill="#334155" />
                  <circle cx="172" cy="268" r="5" fill="#334155" />

                  {/* ══ LIVE CABLES L1 · L2 · L3 ══ */}
                  <line x1="222" y1="156" x2="294" y2="156" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="222" y1="168" x2="294" y2="168" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="222" y1="180" x2="294" y2="180" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="222" y="148" width="72" height="40" rx="4" fill="none" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 2" />
                  <text x="258" y="198" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="monospace">L1 · L2 · L3</text>

                  {/* ══ COMPONENT 2 — CT CLAMP ══ */}
                  <ellipse cx="258" cy="156" rx="13" ry="22" fill="none" stroke="#f97316" strokeWidth="3" />
                  <ellipse cx="258" cy="156" rx="8" ry="15" fill="none" stroke="#fb923c" strokeWidth="1.5" strokeDasharray="3 2" />
                  <rect x="264" y="148" width="22" height="16" rx="3" fill="#431407" stroke="#f97316" strokeWidth="1" />
                  <text x="275" y="157" textAnchor="middle" fill="#fb923c" dominantBaseline="central" fontSize="8" fontFamily="monospace">CT</text>

                  {/* CT clamp label */}
                  <rect x="200" y="215" width="116" height="44" rx="6" fill="#431407" stroke="#f97316" strokeWidth="0.5" />
                  <text x="258" y="232" textAnchor="middle" dominantBaseline="central" fill="#fb923c" fontSize="13" fontWeight="600" fontFamily="sans-serif">SCT-013-000</text>
                  <text x="258" y="248" textAnchor="middle" dominantBaseline="central" fill="#f97316" fontSize="11" fontFamily="sans-serif">CT clamp · ±1% RMS</text>
                  <line x1="258" y1="178" x2="258" y2="215" stroke="#f97316" strokeWidth="0.5" strokeDasharray="3 2" />

                  {/* ══ WIRE CT CLAMP → ESP32 ══ */}
                  <path d="M316 162 L360 162 L360 205" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow-sm)" />
                  <text x="338" y="154" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="sans-serif">analog signal</text>

                  {/* ══ COMPONENT 3 — MINUS-18 ENCLOSURE ══ */}
                  <rect x="316" y="200" width="190" height="200" rx="10" fill="#022c22" stroke="#10b981" strokeWidth="0.5" />
                  <text x="411" y="224" textAnchor="middle" dominantBaseline="central" fill="#34d399" fontSize="13" fontWeight="600" fontFamily="sans-serif">Minus-18 enclosure</text>
                  <text x="411" y="242" textAnchor="middle" dominantBaseline="central" fill="#10b981" fontSize="11" fontFamily="sans-serif">IP65 secure node</text>

                  {/* ESP32-S3 chip */}
                  <rect x="332" y="258" width="74" height="52" rx="6" fill="#0c2d6b" stroke="#3b82f6" strokeWidth="0.5" />
                  <text x="369" y="278" textAnchor="middle" dominantBaseline="central" fill="#93c5fd" fontSize="13" fontWeight="600" fontFamily="sans-serif">ESP32-S3</text>
                  <text x="369" y="296" textAnchor="middle" dominantBaseline="central" fill="#60a5fa" fontSize="11" fontFamily="sans-serif">ADC · MCU</text>
                  {/* Chip pins */}
                  {[268, 278, 288].map(y => (
                    <g key={y}>
                      <line x1="332" y1={y} x2="324" y2={y} stroke="#334155" strokeWidth="0.5" />
                      <line x1="406" y1={y} x2="414" y2={y} stroke="#334155" strokeWidth="0.5" />
                    </g>
                  ))}

                  {/* Arrow ESP32 → ATECC */}
                  <line x1="414" y1="284" x2="432" y2="284" fill="none" stroke="#475569" strokeWidth="1" markerEnd="url(#arrow-sm)" />

                  {/* ATECC608A chip */}
                  <rect x="432" y="258" width="60" height="52" rx="6" fill="#422006" stroke="#f59e0b" strokeWidth="0.5" />
                  <text x="462" y="274" textAnchor="middle" dominantBaseline="central" fill="#fcd34d" fontSize="12" fontWeight="600" fontFamily="sans-serif">ATECC</text>
                  <text x="462" y="290" textAnchor="middle" dominantBaseline="central" fill="#fcd34d" fontSize="12" fontWeight="600" fontFamily="sans-serif">608A</text>
                  <text x="462" y="306" textAnchor="middle" dominantBaseline="central" fill="#f59e0b" fontSize="10" fontFamily="sans-serif">sign</text>

                  {/* A7672S modem */}
                  <rect x="332" y="330" width="160" height="52" rx="6" fill="#052e16" stroke="#10b981" strokeWidth="0.5" />
                  <text x="412" y="352" textAnchor="middle" dominantBaseline="central" fill="#4ade80" fontSize="13" fontWeight="600" fontFamily="sans-serif">A7672S modem</text>
                  <text x="412" y="370" textAnchor="middle" dominantBaseline="central" fill="#22c55e" fontSize="11" fontFamily="sans-serif">4G LTE · 2.4 KB avg payload</text>

                  {/* MCU → modem */}
                  <line x1="369" y1="310" x2="369" y2="330" fill="none" stroke="#475569" strokeWidth="1" markerEnd="url(#arrow-sm)" />
                  {/* ATECC → modem */}
                  <path d="M462 310 L462 322 L412 322 L412 330" fill="none" stroke="#475569" strokeWidth="1" markerEnd="url(#arrow-sm)" />

                  {/* ══ ANTENNA ══ */}
                  <line x1="492" y1="200" x2="492" y2="158" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="492" y1="158" x2="480" y2="148" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="492" y1="158" x2="504" y2="148" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                  {/* LTE arcs */}
                  <path d="M510 152 Q528 142 544 152" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.9" />
                  <path d="M516 144 Q536 132 554 144" fill="none" stroke="#10b981" strokeWidth="1" opacity="0.6" />
                  <path d="M522 136 Q544 122 564 136" fill="none" stroke="#10b981" strokeWidth="0.7" opacity="0.35" />
                  <text x="492" y="142" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="sans-serif">4G LTE</text>

                  {/* ══ PLC PANEL ══ */}
                  <rect x="540" y="80" width="100" height="180" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
                  <text x="590" y="104" textAnchor="middle" dominantBaseline="central" fill="#f1f5f9" fontSize="13" fontWeight="600" fontFamily="sans-serif">PLC panel</text>
                  <rect x="552" y="118" width="76" height="40" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="0.5" />
                  <circle cx="566" cy="130" r="4" fill="#10b981" />
                  <circle cx="580" cy="130" r="4" fill="#10b981" />
                  <circle cx="594" cy="130" r="4" fill="#10b981" />
                  <circle cx="608" cy="130" r="4" fill="#ef4444" />
                  <rect x="556" y="142" width="68" height="3" rx="1" fill="#334155" />
                  <rect x="556" y="150" width="68" height="3" rx="1" fill="#334155" />
                  {[564, 590, 616].map(cx => (
                    <circle key={cx} cx={cx} cy={220} r="8" fill="#0f172a" stroke="#334155" strokeWidth="0.5" />
                  ))}
                  {/* Wire: compressor → PLC */}
                  <path d="M222 190 L520 190 L520 168 L540 168" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />

                  {/* ══ CLOUD LEDGER ══ */}
                  <rect x="530" y="290" width="124" height="80" rx="10" fill="none" stroke="#334155" strokeWidth="0.5" strokeDasharray="4 3" />
                  <rect x="536" y="298" width="112" height="64" rx="8" fill="#1e1b4b" stroke="#6366f1" strokeWidth="0.5" />
                  <text x="592" y="322" textAnchor="middle" dominantBaseline="central" fill="#a5b4fc" fontSize="13" fontWeight="600" fontFamily="sans-serif">Cloud ledger</text>
                  <text x="592" y="340" textAnchor="middle" dominantBaseline="central" fill="#818cf8" fontSize="11" fontFamily="sans-serif">signed · verified</text>
                  <text x="592" y="354" textAnchor="middle" dominantBaseline="central" fill="#818cf8" fontSize="11" fontFamily="sans-serif">immutable record</text>

                  {/* LTE → Cloud arrow */}
                  <path d="M506 200 L506 330 L536 330" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#arrow-sm)" />
                  <text x="514" y="274" textAnchor="start" fill="#475569" fontSize="10" fontFamily="sans-serif">TLS</text>

                  {/* ══ ENVIRONMENT BADGES ══ */}
                  <rect x="52" y="326" width="136" height="32" rx="6" fill="#0c1a3a" stroke="#3b82f6" strokeWidth="0.5" />
                  <text x="120" y="344" textAnchor="middle" dominantBaseline="central" fill="#93c5fd" fontSize="13" fontWeight="600" fontFamily="sans-serif">-20°C zone</text>
                  <rect x="52" y="368" width="136" height="32" rx="6" fill="#0c1a3a" stroke="#3b82f6" strokeWidth="0.5" />
                  <text x="120" y="384" textAnchor="middle" dominantBaseline="central" fill="#60a5fa" fontSize="11" fontFamily="sans-serif">-40°C to +85°C rated</text>
                  <path d="M188 342 L220 342 L220 300 L316 300" fill="none" stroke="#1e3a5f" strokeWidth="0.5" strokeDasharray="3 2" />

                  {/* ══ DATA PIPELINE STRIP ══ */}
                  <rect x="28" y="524" width="624" height="72" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="0.5" />
                  <text x="340" y="540" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="monospace">Data pipeline</text>

                  {/* Pipeline step 1 — CT Clamp */}
                  <rect x="44" y="548" width="88" height="36" rx="6" fill="#431407" stroke="#f97316" strokeWidth="0.5" />
                  <text x="88" y="562" textAnchor="middle" dominantBaseline="central" fill="#fb923c" fontSize="12" fontWeight="600" fontFamily="sans-serif">CT clamp</text>
                  <text x="88" y="576" textAnchor="middle" dominantBaseline="central" fill="#f97316" fontSize="10" fontFamily="sans-serif">capture</text>
                  <line x1="132" y1="566" x2="152" y2="566" stroke="#475569" strokeWidth="1" markerEnd="url(#arrow-sm)" />

                  {/* Pipeline step 2 — ESP32 */}
                  <rect x="152" y="548" width="88" height="36" rx="6" fill="#0c2d6b" stroke="#3b82f6" strokeWidth="0.5" />
                  <text x="196" y="562" textAnchor="middle" dominantBaseline="central" fill="#93c5fd" fontSize="12" fontWeight="600" fontFamily="sans-serif">ESP32-S3</text>
                  <text x="196" y="576" textAnchor="middle" dominantBaseline="central" fill="#60a5fa" fontSize="10" fontFamily="sans-serif">ADC sample</text>
                  <line x1="240" y1="566" x2="260" y2="566" stroke="#475569" strokeWidth="1" markerEnd="url(#arrow-sm)" />

                  {/* Pipeline step 3 — ATECC */}
                  <rect x="260" y="548" width="88" height="36" rx="6" fill="#422006" stroke="#f59e0b" strokeWidth="0.5" />
                  <text x="304" y="562" textAnchor="middle" dominantBaseline="central" fill="#fcd34d" fontSize="12" fontWeight="600" fontFamily="sans-serif">ATECC608A</text>
                  <text x="304" y="576" textAnchor="middle" dominantBaseline="central" fill="#f59e0b" fontSize="10" fontFamily="sans-serif">crypto sign</text>
                  <line x1="348" y1="566" x2="368" y2="566" stroke="#475569" strokeWidth="1" markerEnd="url(#arrow-sm)" />

                  {/* Pipeline step 4 — A7672S */}
                  <rect x="368" y="548" width="96" height="36" rx="6" fill="#052e16" stroke="#10b981" strokeWidth="0.5" />
                  <text x="416" y="562" textAnchor="middle" dominantBaseline="central" fill="#4ade80" fontSize="12" fontWeight="600" fontFamily="sans-serif">A7672S</text>
                  <text x="416" y="576" textAnchor="middle" dominantBaseline="central" fill="#22c55e" fontSize="10" fontFamily="sans-serif">4G transmit</text>
                  <line x1="464" y1="566" x2="484" y2="566" stroke="#475569" strokeWidth="1" markerEnd="url(#arrow-sm)" />

                  {/* Pipeline step 5 — Cloud */}
                  <rect x="484" y="548" width="96" height="36" rx="6" fill="#1e1b4b" stroke="#6366f1" strokeWidth="0.5" />
                  <text x="532" y="562" textAnchor="middle" dominantBaseline="central" fill="#a5b4fc" fontSize="12" fontWeight="600" fontFamily="sans-serif">Cloud ledger</text>
                  <text x="532" y="576" textAnchor="middle" dominantBaseline="central" fill="#818cf8" fontSize="10" fontFamily="sans-serif">verify &amp; store</text>
                </svg>
              </div>

              {/* ── DETAIL CARDS ── */}
              <div className="space-y-5">
                <div className="border-l-2 border-orange-500 pl-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={16} className="text-orange-400" />
                    <span className="text-orange-400 font-bold text-sm uppercase tracking-wide">Point of Data Capture</span>
                  </div>
                  <div className="text-white font-semibold mb-1">SCT-013-000 CT Clamp</div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Clamped non-invasively on the L1 live phase cable of the 120 HP compressor. Measures
                    true RMS current in real-time with ±1% accuracy. No circuit interruption — no
                    shutdown required.
                  </p>
                </div>

                <div className="border-l-2 border-emerald-500 pl-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield size={16} className="text-emerald-400" />
                    <span className="text-emerald-400 font-bold text-sm uppercase tracking-wide">Hardware-Bound Trust Anchor</span>
                  </div>
                  <div className="text-white font-semibold mb-1">Minus-18 Secure Enclosure</div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    IP65 enclosure mounted adjacent to the PLC panel. The ATECC608A chip inside
                    cryptographically signs every data packet with a device-unique private key that
                    never leaves the hardware.
                  </p>
                </div>

                <div className="border-l-2 border-blue-500 pl-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Radio size={16} className="text-blue-400" />
                    <span className="text-blue-400 font-bold text-sm uppercase tracking-wide">Transmission</span>
                  </div>
                  <div className="text-white font-semibold mb-1">4G LTE Uplink</div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Signed, compressed data packets transmitted every 15 minutes via A7672S modem.
                    Average payload: 2.4 KB. Operates on BSNL/Airtel rural coverage — verified for
                    Sonepat-Panipat belt.
                  </p>
                </div>

                <div className="border-l-2 border-blue-400 pl-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer size={16} className="text-blue-400" />
                    <span className="text-blue-400 font-bold text-sm uppercase tracking-wide">Environmental Context</span>
                  </div>
                  <div className="text-white font-semibold mb-1">-20°C Cold Storage Environment</div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Designed for cold storage and refrigeration — the #1 MSME energy consumer in
                    the Sonepat agri-processing belt. Industrial-grade component selection rated
                    from -40°C to +85°C.
                  </p>
                </div>
              </div>
            </div>

            {/* ── PIPELINE LEGEND (bottom) ── */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs">
              {[
                { label: 'CT Clamp', color: 'bg-orange-500/20 border-orange-500/40 text-orange-300' },
                { arrow: true },
                { label: 'ESP32-S3 ADC', color: 'bg-blue-500/20 border-blue-500/40 text-blue-300' },
                { arrow: true },
                { label: 'ATECC608A Sign', color: 'bg-amber-500/20 border-amber-500/40 text-amber-300' },
                { arrow: true },
                { label: 'A7672S Transmit', color: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' },
                { arrow: true },
                { label: 'Cloud Ledger', color: 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' },
              ].map((item, i) =>
                item.arrow ? (
                  <ArrowRight key={i} size={14} className="text-slate-600" />
                ) : (
                  <span key={i} className={`px-3 py-1.5 border rounded font-semibold ${item.color}`}>
                    {item.label}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}