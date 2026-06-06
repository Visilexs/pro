import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import DecodeText from '../components/DecodeText';

const steps = [
  { n: '01', title: 'SELECT', body: 'Pick a proxy class and package from the deployment matrix. No account, no sales call — checkout as a guest in seconds.' },
  { n: '02', title: 'AUTHENTICATE', body: 'Receive credentials instantly via email. Authenticate with user:pass or whitelist your IP — no waiting on provisioning.' },
  { n: '03', title: 'ROUTE', body: 'Point your client at gw.proxies.fo and start routing. Scale from one request to millions on the same endpoint.' },
];

function Step({ s, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="step"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
        <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(40px, 6vw, 64px)', lineHeight: 1, color: 'var(--pink)', letterSpacing: '-0.04em' }}>{s.n}</span>
        <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        <span style={{ width: 9, height: 9, background: 'var(--pink)', borderRadius: '50%' }} />
      </div>
      <h3 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(20px, 2.6vw, 28px)', letterSpacing: '-0.02em', marginBottom: 12, color: 'var(--text)' }}>{s.title}</h3>
      <p style={{ fontFamily: 'var(--mono)', fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.7 }}>{s.body}</p>
    </motion.div>
  );
}

export default function Process() {
  return (
    <section style={{ borderTop: '1px solid var(--line-bright)', background: 'var(--surface)', padding: 'clamp(80px, 12vw, 140px) 0' }}>
      <div className="shell">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 56 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>[ 03 ] / DEPLOYMENT SEQUENCE</div>
            <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
              <DecodeText text="LIVE IN 3 STEPS" />
            </h2>
          </div>
          <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)', maxWidth: 280, lineHeight: 1.6 }}>
            {'// '}from checkout to first request in under a minute.
          </p>
        </div>

        <div className="step-grid">
          {steps.map((s, i) => <Step key={s.n} s={s} index={i} />)}
        </div>
      </div>

      <style>{`
        .step-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(28px, 5vw, 64px);
        }
        @media (max-width: 760px) { .step-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
