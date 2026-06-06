import { useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { useRef } from 'react';
import DecodeText from '../components/DecodeText';
import { useCheckout } from '../checkout/Checkout';

const products = [
  {
    id: 'ISP',
    title: 'ISP PROXIES',
    price: '$3',
    unit: '/start',
    spec: ['STATIC', 'TIER-1', '10GBPS', 'LOW-FRAUD'],
    desc: 'Premium static IPs on Tier-1 ISP networks with low fraud scores — working reliably across all sites.',
    detail: [['TYPE', 'Static residential'], ['NETWORK', 'Tier-1 ISP'], ['SPEED', '10 Gbps'], ['AUTH', 'User:pass']],
  },
  {
    id: 'DC',
    title: 'DATACENTER PROXIES',
    price: '$7.50',
    unit: '/day',
    spec: ['5000 IPS', 'ROTATING', 'SOCKS5', 'USA/FR'],
    desc: 'High-throughput rotating or sticky datacenter IPs across the USA and France for scraping at scale.',
    detail: [['POOL', '5,000 IPs'], ['MODE', 'Rotating / sticky'], ['PROTO', 'HTTPS · SOCKS5 · UDP'], ['GEO', 'USA · France']],
  },
  {
    id: 'RES',
    title: 'RESIDENTIAL PROXIES',
    price: '$3',
    unit: '/start',
    spec: ['86M+ IPS', '150 GEO', 'STICKY', 'FAST'],
    desc: 'Real device IPs from 150 countries with rotating or sticky sessions and consistently fast speeds.',
    detail: [['POOL', '86,000,000+ IPs'], ['GEO', '150 countries'], ['MODE', 'Rotating / sticky'], ['PROTO', 'Multi-protocol']],
    flag: true,
  },
  {
    id: 'UNL',
    title: 'UNLIMITED RESIDENTIAL',
    price: '$180',
    unit: '/start',
    spec: ['5M IPS', 'UNMETERED', '100+ GEO', 'LOW-LAT'],
    desc: 'Unmetered residential bandwidth across 100+ geos with country targeting and low latency.',
    detail: [['POOL', '5,000,000 IPs'], ['BANDWIDTH', 'Unlimited'], ['GEO', '100+ targeted'], ['LATENCY', 'Low']],
  },
  {
    id: 'IP6',
    title: 'IPV6 PROXIES',
    price: '$10',
    unit: '/start',
    spec: ['/29 x2', 'UNLIMITED', 'USER:PASS', 'DEDICATED'],
    desc: 'Dedicated IPv6 subnets with unlimited threads and user:pass authentication for modern workloads.',
    detail: [['SUBNET', '2 × /29 IPv6'], ['THREADS', 'Unlimited'], ['AUTH', 'User:pass'], ['ALLOC', 'Dedicated']],
  },
  {
    id: 'MOB',
    title: 'MOBILE PROXIES',
    price: 'SOON',
    unit: '',
    spec: ['4G/5G', 'CARRIER', 'ROTATE', 'TRUST'],
    desc: 'Real 4G/5G carrier IPs with the highest trust scores — currently in deployment.',
    detail: [['STATUS', 'Coming soon'], ['TYPE', '4G / 5G carrier'], ['ROTATION', 'Automatic'], ['TRUST', 'Highest']],
    soon: true,
  },
];

function Row({ p, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [open, setOpen] = useState(false);
  const { launch } = useCheckout();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      style={{ borderBottom: '1px solid var(--line)', opacity: p.soon ? 0.5 : 1, background: open ? 'var(--surface-2)' : 'transparent', transition: 'background 0.2s' }}
    >
      <button
        onClick={() => !p.soon && setOpen(o => !o)}
        className="prod-row"
        style={{
          width: '100%', textAlign: 'left', cursor: p.soon ? 'default' : 'pointer', position: 'relative',
          borderLeft: '3px solid transparent', transition: 'background 0.2s, border-color 0.2s',
        }}
        onMouseEnter={e => { if (!p.soon) { e.currentTarget.style.background = 'var(--panel)'; e.currentTarget.style.borderLeftColor = 'var(--pink)'; } }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderLeftColor = 'transparent'; }}
      >
        <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 700, color: '#fff', background: 'var(--pink)', padding: '4px 7px', alignSelf: 'center' }}>{String(index + 1).padStart(2, '0')}</span>

        <span style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
          <span style={{
            fontFamily: 'var(--display)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text)',
            fontSize: 'clamp(20px, 3.4vw, 38px)', textTransform: 'uppercase', whiteSpace: 'nowrap',
          }}>{p.title}</span>
          {p.flag && <span className="tag" style={{ border: '1px solid var(--pink)', padding: '3px 8px' }}>POPULAR</span>}
        </span>

        <span className="prod-spec">
          {p.spec.map(s => (
            <span key={s} style={{
              fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.08em',
              color: 'var(--text-muted)', border: '1px solid var(--line)', padding: '3px 7px',
            }}>{s}</span>
          ))}
        </span>

        <span style={{ display: 'flex', alignItems: 'baseline', gap: 4, justifySelf: 'end' }}>
          <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 18, color: p.soon ? 'var(--text-faint)' : 'var(--text)' }}>{p.price}</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-faint)' }}>{p.unit}</span>
          {!p.soon && (
            <motion.span animate={{ rotate: open ? 45 : 0 }} style={{ marginLeft: 14, fontFamily: 'var(--mono)', color: 'var(--pink)', fontSize: 18, lineHeight: 1 }}>+</motion.span>
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="prod-detail">
              <p style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 420 }}>
                {p.desc}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 28px', alignContent: 'start' }}>
                {p.detail.map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: '1px dashed var(--line)', paddingBottom: 6, fontFamily: 'var(--mono)', fontSize: 12 }}>
                    <span style={{ color: 'var(--text-faint)' }}>{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => launch({ productId: p.id })} className="hazard" style={{
                alignSelf: 'start', padding: '12px 22px', background: 'var(--pink)', color: '#fff',
                fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 13, letterSpacing: '0.06em',
                display: 'inline-flex', gap: 10,
              }}>DEPLOY →</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .prod-row {
          display: grid;
          grid-template-columns: 30px minmax(0,1fr) auto auto;
          gap: clamp(12px, 3vw, 36px);
          align-items: center;
          padding: clamp(18px, 2.5vw, 30px) 0;
          transition: background 0.2s;
        }
        .prod-spec { display: flex; gap: 6px; }
        .prod-detail {
          display: grid;
          grid-template-columns: 1fr 1fr auto;
          gap: clamp(20px, 4vw, 48px);
          align-items: center;
          padding: 8px 0 36px 30px;
        }
        @media (max-width: 920px) {
          .prod-spec { display: none; }
        }
        @media (max-width: 700px) {
          .prod-row { grid-template-columns: 24px minmax(0,1fr) auto; }
          .prod-detail { grid-template-columns: 1fr; padding-left: 0; }
        }
      `}</style>
    </motion.div>
  );
}

export default function Products() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section id="products" style={{ padding: 'clamp(80px, 12vw, 140px) 0', background: 'var(--surface)', borderTop: '1px solid var(--line-bright)' }}>
      <div className="shell">
        <div ref={ref} style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          flexWrap: 'wrap', gap: 16, paddingBottom: 28, borderBottom: '1px solid var(--line-bright)',
        }}>
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>[ 01 ] / PRODUCT MANIFEST</div>
            <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
              <DecodeText text="SELECT YOUR VECTOR" />
            </h2>
          </div>
          {inView && (
            <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)', maxWidth: 280, lineHeight: 1.6 }}>
              {'// '}06 infrastructure classes. expand a row to inspect specification.
            </p>
          )}
        </div>

        <div>
          {products.map((p, i) => <Row key={p.id} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
