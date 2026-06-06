import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import DecodeText from '../components/DecodeText';

const cases = [
  { n: 'UC.01', title: 'DATA SCRAPING', body: 'Harvest public data at scale without IP bans, blocks, or rate limits standing in your way.' },
  { n: 'UC.02', title: 'PRICE COMPARISON', body: 'Monitor competitor pricing across regions with accurate, geo-targeted residential exit nodes.' },
  { n: 'UC.03', title: 'SEO MONITORING', body: 'Track rankings exactly as users see them in any of 150+ countries, free of personalisation bias.' },
  { n: 'UC.04', title: 'AD VERIFICATION', body: 'Confirm your campaigns render correctly and detect fraud from real local IP addresses.' },
  { n: 'UC.05', title: 'STOCK MARKET DATA', body: 'Pull low-latency market and financial feeds reliably over a 10Gbps backbone.' },
  { n: 'UC.06', title: 'EMAIL PROTECTION', body: 'Mask infrastructure and protect accounts behind anonymous, no-logs proxy routing.' },
];

function Tile({ c, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
      className="uc-tile"
    >
      <span className="uc-n" style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.14em' }}>{c.n}</span>
      <h3 className="uc-t" style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(22px, 2.8vw, 32px)', letterSpacing: '-0.02em', margin: '18px 0 12px' }}>{c.title}</h3>
      <p className="uc-b" style={{ fontFamily: 'var(--mono)', fontSize: 12.5, lineHeight: 1.7 }}>{c.body}</p>
      <span className="uc-arrow" style={{ fontFamily: 'var(--mono)', fontSize: 13, marginTop: 20, display: 'inline-block' }}>RUN →</span>
    </motion.div>
  );
}

export default function UseCases() {
  const ref = useRef(null);
  return (
    <section style={{ borderTop: '1px solid var(--line-bright)', background: 'var(--bg)', padding: 'clamp(80px, 12vw, 140px) 0' }}>
      <div className="shell">
        <div ref={ref} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>[ 04 ] / DEPLOYMENT VECTORS</div>
            <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
              <DecodeText text="WHAT TEAMS RUN" />
            </h2>
          </div>
          <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)', maxWidth: 280, lineHeight: 1.6 }}>
            {'// '}one network, every workload — from research to revenue operations.
          </p>
        </div>

        <div className="uc-grid">
          {cases.map((c, i) => <Tile key={c.n} c={c} index={i} />)}
        </div>
      </div>

      <style>{`
        .uc-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--line);
          border-left: 1px solid var(--line);
        }
        .uc-tile {
          padding: clamp(28px, 3vw, 44px);
          background: var(--surface);
          border-right: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          transition: background 0.2s;
        }
        .uc-n { color: var(--pink); transition: color 0.2s; }
        .uc-t { color: var(--text); transition: color 0.2s; }
        .uc-b { color: var(--text-muted); transition: color 0.2s; }
        .uc-arrow { color: var(--text-faint); transition: color 0.2s; }
        .uc-tile:hover { background: var(--pink); }
        .uc-tile:hover .uc-n,
        .uc-tile:hover .uc-t,
        .uc-tile:hover .uc-b,
        .uc-tile:hover .uc-arrow { color: #fff; }
        @media (max-width: 860px) { .uc-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 540px) { .uc-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
