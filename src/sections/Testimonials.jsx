import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import DecodeText from '../components/DecodeText';

const signals = [
  { id: 'TX-4471', host: 'SCRAPERPRO', user: 'A.CHEN // LEAD ENG', body: "Their speed, 10Gbps uplink, and 'No Logs' policy are fantastic. No hidden fees, and residential hits 99% success on the most protected sites." },
  { id: 'TX-3902', host: 'DATAHARVEST', user: 'M.SANTOS // FOUNDER', body: 'We run millions of requests daily and it never breaks a sweat. 150-country coverage and country targeting are genuinely unmatched.' },
  { id: 'TX-3318', host: 'PRICETRACK', user: 'J.WALKER // CTO', body: 'ISP proxies are in a different league — Tier-1 networks, low fraud scores, static IPs that stay stable across long sessions.' },
  { id: 'TX-2856', host: 'ADTECH', user: 'S.KIM // GROWTH', body: 'Unlimited residential bandwidth changed how we operate. Low latency across 100+ geos and setup took under an hour.' },
  { id: 'TX-2244', host: 'INDEPENDENT', user: 'D.REYES // DEV', body: 'Starting from $3 is incredible value. Accessing geo-restricted data across 150 countries — rock solid and professional.' },
  { id: 'TX-1907', host: 'RESELLERHUB', user: 'P.PATEL // VP ENG', body: 'The reseller program won us over. Reliable infra, full protocol support, and a no-logs policy our clients trust.' },
];

function Signal({ s, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -12 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
      className="signal"
      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--surface)'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em' }}>
        <span style={{ color: 'var(--pink)' }}>▸ {s.id}</span>
        <span style={{ color: 'var(--text-faint)' }}>{s.host}</span>
      </div>
      <p style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--text)', lineHeight: 1.7, marginBottom: 18 }}>
        <span style={{ color: 'var(--pink)' }}>{'> '}</span>{s.body}
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--line)', paddingTop: 12 }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)' }}>{s.user}</span>
        <span style={{ display: 'flex', gap: 2 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} style={{ color: 'var(--pink)', fontSize: 10 }}>■</span>
          ))}
        </span>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section id="signals" style={{ borderTop: '1px solid var(--line-bright)', padding: 'clamp(80px, 12vw, 140px) 0', background: 'var(--surface)' }}>
      <div className="shell">
        <div ref={ref} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>[ 07 ] / INTERCEPTED SIGNALS</div>
            <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
              <DecodeText text="FIELD TRANSMISSIONS" />
            </h2>
          </div>
          {inView && <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)' }}>4.6★ TRUSTPILOT · {signals.length} DECODED</span>}
        </div>

        <div className="signal-grid">
          {signals.map((s, i) => <Signal key={s.id} s={s} index={i} />)}
        </div>
      </div>

      <style>{`
        .signal-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          border-top: 1px solid var(--line);
          border-left: 1px solid var(--line);
        }
        .signal {
          padding: clamp(24px, 3vw, 36px);
          background: var(--surface);
          border-right: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          transition: background 0.2s;
        }
        @media (max-width: 720px) { .signal-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
