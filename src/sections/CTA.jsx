import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import NetworkField from '../components/NetworkField';
import { useCheckout } from '../checkout/Checkout';

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { launch } = useCheckout();

  return (
    <section style={{ borderTop: '1px solid var(--line-bright)', padding: 'clamp(80px, 12vw, 140px) 0', background: 'var(--bg)' }}>
      <div className="shell">
        <div ref={ref} style={{ position: 'relative', border: '1px solid var(--line-bright)', overflow: 'hidden', background: 'var(--surface)' }}>
          <NetworkField density={0.7} opacity={0.7} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(90% 120% at 50% 50%, transparent, var(--surface) 80%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 2, padding: 'clamp(40px, 8vw, 90px) var(--gutter)', textAlign: 'center' }}>
            <div className="kicker" style={{ marginBottom: 24 }}>[ 09 ] / INITIALIZE</div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(34px, 7vw, 88px)', lineHeight: 0.95, letterSpacing: '-0.04em', textTransform: 'uppercase', marginBottom: 28 }}
            >
              SCALE WITHOUT<br /><span style={{ color: 'var(--pink)' }}>LIMITS</span>
            </motion.h2>

            {/* command prompt */}
            <motion.div
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center',
                fontFamily: 'var(--mono)', fontSize: 'clamp(12px, 2vw, 15px)',
                border: '1px solid var(--line-bright)', background: 'var(--surface-2)', padding: '14px 20px', marginBottom: 36,
              }}
            >
              <span style={{ color: 'var(--pink)' }}>$</span>
              <span style={{ color: 'var(--text-muted)' }}>proxies</span>
              <span>deploy --network global --logs none</span>
              <span className="caret" style={{ color: 'var(--pink)' }}>▮</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', border: '1px solid var(--line)', width: 'fit-content', margin: '0 auto' }}
            >
              <motion.button onClick={() => launch()} whileHover={{ backgroundColor: '#f9018e' }}
                style={{ padding: '16px 36px', background: 'var(--pink)', color: '#fff', fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 14, letterSpacing: '0.06em' }}
              >START_FREE_TRIAL →</motion.button>
              <a href="#" style={{ padding: '16px 36px', color: 'var(--text-muted)', fontFamily: 'var(--mono)', fontWeight: 600, fontSize: 14, letterSpacing: '0.06em', borderLeft: '1px solid var(--line)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >TALK_TO_SALES</a>
            </motion.div>

            <p style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-faint)', letterSpacing: '0.08em', marginTop: 24 }}>
              NO CARD REQUIRED · CANCEL ANYTIME · NO LOGS RETAINED
            </p>
          </div>
          <div className="hazard" style={{ height: 6, position: 'relative', zIndex: 2 }} />
        </div>
      </div>
    </section>
  );
}
