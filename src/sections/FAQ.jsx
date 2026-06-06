import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import DecodeText from '../components/DecodeText';

const faqs = [
  { q: 'DO YOU KEEP ANY LOGS?', a: 'No. We operate a strict no-logs policy — your activity is never recorded. Anonymity is built into the infrastructure by design.' },
  { q: 'WHICH PROTOCOLS ARE SUPPORTED?', a: 'All proxy classes support HTTPS and SOCKS5, with UDP available on datacenter. Authentication is via user:pass or IP whitelisting.' },
  { q: 'HOW MANY COUNTRIES CAN I TARGET?', a: 'Our residential network spans 150+ countries with 86M+ IPs and supports country-level targeting. Unlimited residential covers 100+ targeted geos.' },
  { q: 'WHAT SPEEDS CAN I EXPECT?', a: 'The network runs on a 10Gbps uplink with unlimited bandwidth on eligible plans and 99% uptime across the board.' },
  { q: 'CAN I RESELL PROXIES.FO?', a: 'Yes. Our reseller program offers reliable underlying infrastructure, full protocol support, and the trust of a no-logs network for your clients.' },
  { q: 'HOW DO I GET STARTED?', a: 'Pick a product, provision access from the deployment matrix, and you receive credentials instantly. Plans start from $3.' },
];

function Item({ f, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div style={{ borderBottom: '1px solid var(--line)' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 18,
        padding: 'clamp(20px, 2.5vw, 28px) 0',
      }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 700, color: '#fff', background: 'var(--pink)', padding: '4px 7px' }}>{String(index + 1).padStart(2, '0')}</span>
        <span style={{ flex: 1, fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(16px, 2.2vw, 22px)', letterSpacing: '-0.01em', color: 'var(--text)' }}>{f.q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} style={{ fontFamily: 'var(--mono)', color: 'var(--pink)', fontSize: 22, lineHeight: 1 }}>+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, padding: '0 0 28px 54px', maxWidth: 680 }}>
              <span style={{ color: 'var(--pink)' }}>{'> '}</span>{f.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  return (
    <section style={{ borderTop: '1px solid var(--line-bright)', background: 'var(--bg)', padding: 'clamp(80px, 12vw, 140px) 0' }}>
      <div className="shell">
        <div className="faq-layout">
          <div ref={ref} style={{ position: 'sticky', top: 110, alignSelf: 'start' }}>
            <div className="kicker" style={{ marginBottom: 14 }}>[ 08 ] / QUERY INTERFACE</div>
            <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase', lineHeight: 0.95 }}>
              <DecodeText text="COMMON" /><br /><DecodeText text="QUERIES" speed={1.3} />
            </h2>
            <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)', marginTop: 24, lineHeight: 1.7, maxWidth: 260 }}>
              {'// '}still routing questions? our team responds 24/7.
            </p>
          </div>

          <div>
            {faqs.map((f, i) => <Item key={f.q} f={f} index={i} />)}
          </div>
        </div>
      </div>

      <style>{`
        .faq-layout {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: clamp(32px, 6vw, 80px);
        }
        @media (max-width: 820px) {
          .faq-layout { grid-template-columns: 1fr; }
          .faq-layout > div:first-child { position: static !important; }
        }
      `}</style>
    </section>
  );
}
