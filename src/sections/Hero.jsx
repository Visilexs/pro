import { motion } from 'motion/react';
import NetworkField from '../components/NetworkField';
import DecodeText from '../components/DecodeText';
import { useCheckout } from '../checkout/Checkout';

const geos = [
  { cc: 'US', name: 'UNITED STATES', ips: '341,385' },
  { cc: 'DE', name: 'GERMANY', ips: '103,502' },
  { cc: 'UK', name: 'UNITED KINGDOM', ips: '99,240' },
  { cc: 'FR', name: 'FRANCE', ips: '74,118' },
  { cc: 'JP', name: 'JAPAN', ips: '61,907' },
];

const deployments = [
  { id: 'TX-9F21', plan: 'RESIDENTIAL 25GB', loc: 'US', ago: '12s ago' },
  { id: 'TX-9F18', plan: 'ISP 100 IPS', loc: 'DE', ago: '34s ago' },
  { id: 'TX-9F09', plan: 'DATACENTER 500', loc: 'FR', ago: '1m ago' },
  { id: 'TX-9EF7', plan: 'UNLIMITED RES', loc: 'UK', ago: '2m ago' },
  { id: 'TX-9EE2', plan: 'IPV6 2× /29', loc: 'JP', ago: '3m ago' },
  { id: 'TX-9ED4', plan: 'RESIDENTIAL 5GB', loc: 'US', ago: '4m ago' },
  { id: 'TX-9EC0', plan: 'ISP 25 IPS', loc: 'CA', ago: '5m ago' },
];

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { launch } = useCheckout();
  return (
    <section id="top" className="grid-tex" style={{ position: 'relative', minHeight: '100vh', paddingTop: 82, overflow: 'hidden', background: 'var(--bg)' }}>
      <NetworkField density={1.1} opacity={1} />
      {/* vignette so type stays legible over the field */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(130% 90% at 25% 35%, transparent 20%, var(--bg) 72%)',
      }} />

      <div className="shell" style={{ position: 'relative', zIndex: 2 }}>
        {/* coordinate header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '20px 0', borderBottom: '1px solid var(--line)',
          fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.16em',
          color: 'var(--text-faint)', textTransform: 'uppercase',
        }}>
          <span>[ 00 ] / INDEX</span>
          <span className="hide-sm">LAT 0.0000 · LON 0.0000 · ANON</span>
          <span style={{ color: 'var(--pink)' }}>● LIVE</span>
        </div>

        <div className="hero-grid">
          {/* left: the statement */}
          <div style={{ paddingTop: 'clamp(40px, 7vw, 90px)' }}>
            <motion.div
              initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease }}
              className="tag" style={{ marginBottom: 28 }}
            >
              ◆ RATED 4.6 ON TRUSTPILOT
            </motion.div>

            <h1 style={{
              fontFamily: 'var(--display)', fontWeight: 700,
              fontSize: 'clamp(44px, 9vw, 118px)', lineHeight: 0.92,
              letterSpacing: '-0.04em', textTransform: 'uppercase',
            }}>
              <DecodeText as="span" text="WE ROUTE" style={{ display: 'block' }} />
              <DecodeText as="span" text="THE" speed={1.4}
                style={{ display: 'inline-block', color: 'var(--pink)' }} />{' '}
              <DecodeText as="span" text="INTERNET" speed={0.8}
                style={{ display: 'inline-block' }} />
            </h1>

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                fontFamily: 'var(--mono)', fontSize: 'clamp(13px, 1.6vw, 15px)',
                color: 'var(--text-muted)', maxWidth: 460, marginTop: 32, lineHeight: 1.7,
              }}
            >
              {'>'} Premium proxy infrastructure engineered to scale —
              avoid IP bans, blocks &amp; CAPTCHAs. Leading provider on the internet.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              style={{ display: 'flex', flexWrap: 'wrap', marginTop: 40, border: '1px solid var(--line)', width: 'fit-content' }}
            >
              <motion.button onClick={() => launch()} whileHover={{ backgroundColor: '#f9018e' }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '16px 30px',
                  fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 14, letterSpacing: '0.06em',
                  background: 'var(--pink)', color: '#fff',
                }}
              >
                BUY_NOW <span>→</span>
              </motion.button>
              <a href="#products" style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '16px 30px',
                fontFamily: 'var(--mono)', fontWeight: 600, fontSize: 14, letterSpacing: '0.06em',
                color: 'var(--text-muted)', borderLeft: '1px solid var(--line)',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >VIEW_PRODUCTS</a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.7 }}
              style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-faint)', letterSpacing: '0.05em', flexWrap: 'wrap' }}
            >
              <span><span style={{ color: 'var(--pink)' }}>✓</span> NO ACCOUNT NEEDED</span>
              <span><span style={{ color: 'var(--pink)' }}>✓</span> INSTANT DELIVERY</span>
              <span><span style={{ color: 'var(--pink)' }}>✓</span> CRYPTO &amp; CARD</span>
            </motion.div>
          </div>

          {/* right: live geo manifest */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            style={{ border: '1px solid var(--line-bright)', background: 'var(--surface)', alignSelf: 'end', marginBottom: 'clamp(20px, 4vw, 48px)' }}
          >
            <div style={{
              display: 'flex', justifyContent: 'space-between', padding: '12px 16px',
              borderBottom: '1px solid var(--line)', fontFamily: 'var(--mono)',
              fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase',
            }}>
              <span>LIVE NODE MANIFEST</span>
              <span style={{ color: 'var(--pink)' }} className="caret">▮</span>
            </div>
            {geos.map((g, i) => (
              <motion.div key={g.cc}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                style={{
                  display: 'grid', gridTemplateColumns: '34px 1fr auto', gap: 12, alignItems: 'center',
                  padding: '13px 16px', borderBottom: i < geos.length - 1 ? '1px solid var(--line)' : 'none',
                  fontFamily: 'var(--mono)', fontSize: 12,
                }}
              >
                <span style={{ color: 'var(--pink)', fontWeight: 700 }}>{g.cc}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 11, letterSpacing: '0.05em' }}>{g.name}</span>
                <span style={{ fontWeight: 600 }}>{g.ips}</span>
              </motion.div>
            ))}
            <div className="hazard" style={{ height: 6 }} />
          </motion.div>
        </div>

        {/* bottom stat ledger */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="stat-ledger"
        >
          {[
            ['86M+', 'RESIDENTIAL IPS'],
            ['150+', 'COUNTRIES'],
            ['10', 'GBPS UPLINK'],
            ['00', 'LOGS RETAINED'],
          ].map(([v, l], i) => (
            <div key={l} style={{
              padding: '22px 0', borderTop: '1px solid var(--line)',
              borderLeft: i === 0 ? 'none' : '1px solid var(--line)',
              paddingLeft: i === 0 ? 0 : 'clamp(12px, 3vw, 32px)',
            }}>
              <div style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {v}
              </div>
              <div className="kicker" style={{ marginTop: 8 }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Live deployments ticker — social proof */}
      <div style={{ position: 'relative', zIndex: 2, borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'var(--surface)', overflow: 'hidden', marginTop: 'clamp(28px, 5vw, 60px)' }}>
        <div style={{ display: 'flex', alignItems: 'stretch' }}>
          <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8, padding: '11px 16px', background: 'var(--pink)', color: '#fff', fontFamily: 'var(--mono)', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.12em' }}>
            <span className="caret">●</span> LIVE
          </span>
          <div style={{ overflow: 'hidden', flex: 1, display: 'flex', alignItems: 'center' }}>
            <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              style={{ display: 'flex', gap: 28, width: 'max-content', whiteSpace: 'nowrap', paddingLeft: 20 }}>
              {[...deployments, ...deployments].map((d, i) => (
                <span key={i} style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                  <span style={{ color: 'var(--pink)' }}>▸</span> {d.id} deployed <span style={{ color: 'var(--text)' }}>{d.plan}</span> · {d.loc} · {d.ago}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: clamp(24px, 5vw, 64px);
          min-height: 56vh;
        }
        .stat-ledger {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          margin-top: clamp(20px, 4vw, 40px);
        }
        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr; }
          .stat-ledger { grid-template-columns: repeat(2, 1fr); }
          .stat-ledger > div:nth-child(2) { border-left: none !important; padding-left: 0 !important; }
        }
      `}</style>
    </section>
  );
}
