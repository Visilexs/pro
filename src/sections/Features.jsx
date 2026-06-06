import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import DecodeText from '../components/DecodeText';

const features = [
  { code: 'SEC.01', title: 'NO-LOGS POLICY', body: 'Activity is never recorded. Full anonymity is built into the infrastructure by design.' },
  { code: 'NET.02', title: '99% UPTIME', body: 'Enterprise-grade backbone with unlimited bandwidth and reliability you can build on.' },
  { code: 'SPD.03', title: '10 GBPS UPLINK', body: 'A high-capacity backbone delivers the fastest speeds available, even at heavy concurrency.' },
  { code: 'PRT.04', title: 'HTTPS / SOCKS5 / UDP', body: 'Full protocol support with optional user:pass authentication across every proxy class.' },
  { code: 'GEO.05', title: '150+ COUNTRIES', body: 'A global pool of 86M+ residential IPs with country-level targeting wherever you operate.' },
  { code: 'SUP.06', title: '24/7 SUPPORT', body: 'Responsive assistance from a team that understands proxies — around the clock.' },
];

function Cell({ f, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="feat-cell"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <span className="fc-code" style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.14em' }}>{f.code}</span>
        <span className="fc-idx" style={{ fontFamily: 'var(--mono)', fontSize: 11 }}>{String(index + 1).padStart(2, '0')}/06</span>
      </div>
      <h3 className="fc-title" style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(20px, 2.4vw, 26px)', letterSpacing: '-0.02em', marginBottom: 12 }}>
        {f.title}
      </h3>
      <p className="fc-body" style={{ fontFamily: 'var(--mono)', fontSize: 12.5, lineHeight: 1.7 }}>{f.body}</p>
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section id="features" style={{ position: 'relative', borderTop: '1px solid var(--line-bright)', background: 'var(--bg)' }}>
      <div className="shell" style={{ position: 'relative', zIndex: 2, padding: 'clamp(80px, 12vw, 140px) 0' }}>
        <div ref={ref} style={{ marginBottom: 56 }}>
          <div className="kicker" style={{ marginBottom: 14 }}>[ 02 ] / NETWORK CAPABILITIES</div>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase', maxWidth: 900 }}>
            <DecodeText text="BUILT TO ROUTE AT SCALE" />
          </h2>
        </div>

        <div className="feat-grid">
          {features.map((f, i) => <Cell key={f.code} f={f} index={i} />)}
        </div>
      </div>

      <style>{`
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--line);
          border-left: 1px solid var(--line);
        }
        .feat-cell {
          padding: clamp(28px, 3vw, 44px);
          background: var(--surface);
          border-right: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          transition: background 0.2s;
        }
        .fc-code { color: var(--pink); transition: color 0.2s; }
        .fc-idx { color: var(--text-faint); transition: color 0.2s; }
        .fc-title { color: var(--text); transition: color 0.2s; }
        .fc-body { color: var(--text-muted); transition: color 0.2s; }
        .feat-cell:hover { background: var(--pink); }
        .feat-cell:hover .fc-code,
        .feat-cell:hover .fc-idx,
        .feat-cell:hover .fc-title,
        .feat-cell:hover .fc-body { color: #fff; }
        @media (max-width: 860px) { .feat-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 540px) { .feat-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
