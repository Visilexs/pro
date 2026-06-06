import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import DecodeText from '../components/DecodeText';
import { useCheckout } from '../checkout/Checkout';

const plans = {
  RESIDENTIAL: [
    { name: 'STARTER', price: { m: 9, a: 7 }, gb: '5 GB', f: ['5 GB bandwidth', 'Rotating IPs', '150+ countries', 'HTTP/SOCKS5', 'Email support'] },
    { name: 'PRO', price: { m: 29, a: 23 }, gb: '25 GB', f: ['25 GB bandwidth', 'Sticky sessions', 'Country targeting', 'HTTP/SOCKS5/UDP', 'Priority support'], pop: true },
    { name: 'BUSINESS', price: { m: 79, a: 63 }, gb: '100 GB', f: ['100 GB bandwidth', 'Unlimited threads', 'All targeting', 'API access', '24/7 support'] },
    { name: 'ENTERPRISE', price: { m: null, a: null }, gb: 'CUSTOM', f: ['Custom bandwidth', 'Dedicated pool', 'SLA guarantee', 'Account manager', 'Onboarding'] },
  ],
  DATACENTER: [
    { name: 'STARTER', price: { m: 8, a: 6 }, gb: '50 IPS', f: ['50 IPs', 'USA & France', 'HTTP/SOCKS5', 'Basic stats', 'Email support'] },
    { name: 'PRO', price: { m: 19, a: 15 }, gb: '500 IPS', f: ['500 IPs', '10 Gbps speed', 'Rotating/sticky', 'Dashboard', 'Chat support'], pop: true },
    { name: 'BUSINESS', price: { m: 49, a: 39 }, gb: '2000 IPS', f: ['2,000 IPs', 'Dedicated servers', 'IPv4 & IPv6', 'API access', 'Priority support'] },
    { name: 'ENTERPRISE', price: { m: null, a: null }, gb: 'CUSTOM', f: ['Custom IP count', 'Private subnets', '10Gbps+ speeds', 'SLA guarantee', 'Account manager'] },
  ],
};

function Column({ plan, billing, index, productId }) {
  const price = plan.price[billing === 'annual' ? 'a' : 'm'];
  const pop = plan.pop;
  const { launch } = useCheckout();
  const onDeploy = () => launch(price != null ? { productId, packIdx: index } : {});
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      style={{
        borderRight: '1px solid var(--line)',
        background: pop ? 'var(--pink)' : 'var(--surface)',
        color: pop ? '#fff' : 'inherit',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{ padding: '20px', borderBottom: pop ? '1px solid rgba(255,255,255,0.25)' : '1px solid var(--line)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.12em', fontWeight: 600 }}>{plan.name}</span>
          {pop && <span style={{ fontFamily: 'var(--mono)', fontSize: 9.5, letterSpacing: '0.1em', border: '1px solid #fff', padding: '2px 6px' }}>★ POPULAR</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          {price != null ? (
            <>
              <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em', lineHeight: 1 }}>${price}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, opacity: 0.7 }}>/mo</span>
            </>
          ) : (
            <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.02em' }}>CUSTOM</span>
          )}
        </div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, marginTop: 8, opacity: 0.65 }}>
          {plan.gb} · {price != null && billing === 'annual' ? `SAVE ${Math.round((1 - plan.price.a / plan.price.m) * 100)}%` : 'BANDWIDTH'}
        </div>
      </div>

      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
        {plan.f.map(item => (
          <div key={item} style={{ display: 'flex', gap: 9, fontFamily: 'var(--mono)', fontSize: 11.5, lineHeight: 1.4, opacity: pop ? 1 : 0.8 }}>
            <span style={{ color: pop ? '#fff' : 'var(--pink)' }}>+</span>{item}
          </div>
        ))}
      </div>

      <button onClick={onDeploy} style={{
        margin: 16, padding: '13px', textAlign: 'center',
        fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em',
        background: pop ? '#fff' : 'transparent', color: pop ? 'var(--pink)' : 'var(--text)',
        border: pop ? 'none' : '1px solid var(--line-bright)',
        transition: 'background 0.18s, color 0.18s',
      }}
        onMouseEnter={e => { if (!pop) { e.currentTarget.style.background = 'var(--pink)'; } }}
        onMouseLeave={e => { if (!pop) { e.currentTarget.style.background = 'transparent'; } }}
      >
        {price != null ? 'DEPLOY →' : 'CONTACT →'}
      </button>
    </motion.div>
  );
}

export default function Pricing() {
  const [tab, setTab] = useState('RESIDENTIAL');
  const [billing, setBilling] = useState('monthly');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" style={{ borderTop: '1px solid var(--line-bright)', padding: 'clamp(80px, 12vw, 140px) 0', background: 'var(--bg)' }}>
      <div className="shell">
        <div ref={ref} style={{ marginBottom: 40 }}>
          <div className="kicker" style={{ marginBottom: 14 }}>[ 06 ] / DEPLOYMENT MATRIX</div>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
            <DecodeText text="PROVISION ACCESS" />
          </h2>
        </div>

        {/* control bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 16, border: '1px solid var(--line)', borderBottom: 'none', padding: '12px 16px', background: 'var(--surface-2)',
        }}>
          <div style={{ display: 'flex' }}>
            {Object.keys(plans).map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.08em', padding: '8px 16px',
                color: tab === t ? '#fff' : 'var(--text-faint)',
                background: tab === t ? 'var(--pink)' : 'transparent',
                transition: 'all 0.18s',
              }}>{t}</button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em' }}>
            <span style={{ color: billing === 'monthly' ? 'var(--text)' : 'var(--text-faint)' }}>MONTHLY</span>
            <button onClick={() => setBilling(b => b === 'monthly' ? 'annual' : 'monthly')}
              style={{ width: 40, height: 20, border: '1px solid var(--line-bright)', position: 'relative', display: 'flex' }}>
              <motion.span animate={{ x: billing === 'annual' ? 20 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                style={{ width: 18, height: 18, background: 'var(--pink)', position: 'absolute', top: 0 }} />
            </button>
            <span style={{ color: billing === 'annual' ? 'var(--text)' : 'var(--text-faint)' }}>ANNUAL <span style={{ color: 'var(--pink)' }}>-20%</span></span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={tab}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="price-grid"
          >
            {plans[tab].map((p, i) => <Column key={p.name} plan={p} billing={billing} index={i} productId={tab === 'RESIDENTIAL' ? 'RES' : 'DC'} />)}
          </motion.div>
        </AnimatePresence>
        <div className="hazard" style={{ height: 6 }} />
      </div>

      <style>{`
        .price-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border: 1px solid var(--line);
        }
        @media (max-width: 900px) { .price-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 520px) { .price-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
