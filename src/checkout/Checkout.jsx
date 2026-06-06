import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/* ---- catalog (mirrors proxies.fo product line) ---- */
export const CATALOG = {
  RES: { name: 'RESIDENTIAL', unit: 'BANDWIDTH', packs: [{ label: '5 GB', price: 9 }, { label: '25 GB', price: 29 }, { label: '100 GB', price: 79 }] },
  ISP: { name: 'ISP', unit: 'STATIC IPS', packs: [{ label: '5 IPs', price: 15 }, { label: '25 IPs', price: 60 }, { label: '100 IPs', price: 200 }] },
  DC: { name: 'DATACENTER', unit: 'IP POOL', packs: [{ label: '50 IPs', price: 8 }, { label: '500 IPs', price: 19 }, { label: '2000 IPs', price: 49 }] },
  UNL: { name: 'UNLIMITED RES', unit: 'UNMETERED', packs: [{ label: 'Unlimited', price: 180 }] },
  IP6: { name: 'IPV6', unit: 'SUBNETS', packs: [{ label: '2× /29', price: 10 }] },
};

const Ctx = createContext(null);
export const useCheckout = () => useContext(Ctx);

const MONO = 'var(--mono)';
const DISPLAY = 'var(--display)';

export function CheckoutProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [productId, setProductId] = useState('RES');
  const [packIdx, setPackIdx] = useState(1);
  const [qty, setQty] = useState(1);
  const [annual, setAnnual] = useState(false);
  const [email, setEmail] = useState('');
  const [pay, setPay] = useState('CARD');
  const [stage, setStage] = useState('config'); // config | deploy | done

  const launch = useCallback((opts = {}) => {
    if (opts.productId && CATALOG[opts.productId]) {
      setProductId(opts.productId);
      setPackIdx(opts.packIdx ?? 1);
    }
    setStage('config');
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const product = CATALOG[productId];
  const pack = product.packs[Math.min(packIdx, product.packs.length - 1)];
  const monthly = pack.price * qty;
  const total = annual ? Math.round(monthly * 12 * 0.8) : monthly;

  return (
    <Ctx.Provider value={{ launch }}>
      {children}
      <AnimatePresence>
        {open && (
          <Modal
            close={close} stage={stage} setStage={setStage}
            productId={productId} setProductId={setProductId}
            packIdx={packIdx} setPackIdx={setPackIdx}
            qty={qty} setQty={setQty} annual={annual} setAnnual={setAnnual}
            email={email} setEmail={setEmail} pay={pay} setPay={setPay}
            product={product} pack={pack} monthly={monthly} total={total}
          />
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--text-faint)', marginBottom: 9, textTransform: 'uppercase' }}>{label}</div>
      {children}
    </div>
  );
}

const chip = (active) => ({
  fontFamily: MONO, fontSize: 11.5, letterSpacing: '0.04em', padding: '9px 12px',
  border: `1px solid ${active ? 'var(--pink)' : 'var(--line)'}`,
  background: active ? 'var(--pink)' : 'transparent',
  color: active ? '#fff' : 'var(--text-muted)', transition: 'all 0.15s', cursor: 'pointer',
});

function Modal(props) {
  const { close, stage, setStage, productId, setProductId, packIdx, setPackIdx,
    qty, setQty, annual, setAnnual, email, setEmail, pay, setPay, product, pack, monthly, total } = props;

  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const canSubmit = emailOk && total > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={close}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(2,2,4,0.82)',
        backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        padding: 'clamp(8px, 4vh, 48px) 16px', overflowY: 'auto',
      }}
    >
      <motion.div
        onClick={e => e.stopPropagation()}
        initial={{ y: 24, opacity: 0, scale: 0.99 }} animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: '100%', maxWidth: 900, background: 'var(--surface)', border: '1px solid var(--line-bright)' }}
      >
        {/* title bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--line)', background: 'var(--surface-2)' }}>
          <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--pink)' }}>●</span> GUEST_CHECKOUT — NO ACCOUNT REQUIRED
          </span>
          <button onClick={close} style={{ fontFamily: MONO, fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>[ ESC ✕ ]</button>
        </div>

        {stage === 'config' && (
          <div className="co-grid">
            {/* left: configure */}
            <div style={{ padding: 'clamp(20px, 3vw, 32px)', borderRight: '1px solid var(--line)' }}>
              <Field label="01 / Select Product">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {Object.entries(CATALOG).map(([id, p]) => (
                    <button key={id} style={chip(id === productId)} onClick={() => { setProductId(id); setPackIdx(0); }}>{p.name}</button>
                  ))}
                </div>
              </Field>

              <Field label={`02 / Package · ${product.unit}`}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {product.packs.map((pk, i) => (
                    <button key={pk.label} style={chip(i === Math.min(packIdx, product.packs.length - 1))} onClick={() => setPackIdx(i)}>
                      {pk.label} · ${pk.price}
                    </button>
                  ))}
                </div>
              </Field>

              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                <Field label="03 / Quantity">
                  <div style={{ display: 'flex', border: '1px solid var(--line)', width: 'fit-content' }}>
                    <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '8px 14px', fontFamily: MONO, color: 'var(--pink)' }}>−</button>
                    <span style={{ padding: '8px 16px', fontFamily: MONO, fontSize: 13, borderLeft: '1px solid var(--line)', borderRight: '1px solid var(--line)', minWidth: 44, textAlign: 'center' }}>{qty}</span>
                    <button onClick={() => setQty(q => Math.min(20, q + 1))} style={{ padding: '8px 14px', fontFamily: MONO, color: 'var(--pink)' }}>+</button>
                  </div>
                </Field>
                <Field label="Billing">
                  <div style={{ display: 'flex' }}>
                    <button style={chip(!annual)} onClick={() => setAnnual(false)}>MONTHLY</button>
                    <button style={chip(annual)} onClick={() => setAnnual(true)}>ANNUAL −20%</button>
                  </div>
                </Field>
              </div>

              <div style={{ height: 1, background: 'var(--line)', margin: '6px 0 22px' }} />

              <Field label="04 / Email (delivery — no password needed)">
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" inputMode="email"
                  style={{
                    width: '100%', padding: '12px 14px', background: 'var(--bg)', border: `1px solid ${email && !emailOk ? 'var(--pink)' : 'var(--line)'}`,
                    color: 'var(--text)', fontFamily: MONO, fontSize: 13, outline: 'none',
                  }} />
              </Field>

              <Field label="05 / Payment Method">
                <div style={{ display: 'flex', gap: 8 }}>
                  {['CARD', 'CRYPTO', 'PAYPAL'].map(m => (
                    <button key={m} style={chip(m === pay)} onClick={() => setPay(m)}>{m}</button>
                  ))}
                </div>
                {pay === 'CARD' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8, marginTop: 10 }}>
                    <input placeholder="CARD NUMBER" style={inputS} />
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input placeholder="MM / YY" style={inputS} />
                      <input placeholder="CVC" style={inputS} />
                    </div>
                  </div>
                )}
                {pay === 'CRYPTO' && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    {['BTC', 'ETH', 'USDT', 'LTC'].map(c => <span key={c} style={{ fontFamily: MONO, fontSize: 11, border: '1px solid var(--line)', padding: '8px 12px', color: 'var(--text-muted)' }}>{c}</span>)}
                  </div>
                )}
                {pay === 'PAYPAL' && (
                  <p style={{ fontFamily: MONO, fontSize: 11.5, color: 'var(--text-muted)', marginTop: 10 }}>{'> '}You'll be redirected to PayPal to complete payment securely.</p>
                )}
              </Field>
            </div>

            {/* right: order summary */}
            <div style={{ padding: 'clamp(20px, 3vw, 32px)', background: 'var(--surface-2)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--text-faint)', marginBottom: 18 }}>ORDER MANIFEST</div>

              <Line k={`${product.name} ${pack.label}`} v={`$${pack.price}`} />
              <Line k="QUANTITY" v={`× ${qty}`} />
              <Line k="BILLING" v={annual ? 'ANNUAL' : 'MONTHLY'} />
              {annual && <Line k="DISCOUNT" v="−20%" pink />}

              <div style={{ height: 1, background: 'var(--line)', margin: '14px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                <span style={{ fontFamily: MONO, fontSize: 12, color: 'var(--text-muted)' }}>TOTAL{annual ? '/YR' : '/MO'}</span>
                <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 40, letterSpacing: '-0.03em' }}>${total}</span>
              </div>

              <button disabled={!canSubmit} onClick={() => { setStage('deploy'); }}
                className={canSubmit ? 'hazard' : ''}
                style={{
                  marginTop: 18, padding: '16px', width: '100%',
                  fontFamily: MONO, fontWeight: 700, fontSize: 14, letterSpacing: '0.06em',
                  background: canSubmit ? 'var(--pink)' : 'var(--line)',
                  color: canSubmit ? '#fff' : 'var(--text-faint)',
                  cursor: canSubmit ? 'pointer' : 'not-allowed', transition: 'all 0.15s',
                }}>
                {canSubmit ? `COMPLETE ORDER → $${total}` : (email && !emailOk ? 'ENTER VALID EMAIL' : 'ENTER EMAIL TO CONTINUE')}
              </button>

              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  'INSTANT DELIVERY — CREDENTIALS IN SECONDS',
                  'NO-LOGS POLICY · FULL ANONYMITY',
                  'CANCEL ANYTIME · 24H REFUND WINDOW',
                  '★ 4.6 / 5 ON TRUSTPILOT',
                ].map(t => (
                  <span key={t} style={{ fontFamily: MONO, fontSize: 10.5, color: 'var(--text-muted)', display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--pink)' }}>✓</span>{t}
                  </span>
                ))}
              </div>
              <p style={{ fontFamily: MONO, fontSize: 9.5, color: 'var(--text-faint)', marginTop: 16, lineHeight: 1.6 }}>
                🔒 SSL-SECURED · PAYMENT DETAILS ARE NEVER STORED ON OUR SERVERS.
              </p>
            </div>
          </div>
        )}

        {stage === 'deploy' && <Deploy onDone={() => setStage('done')} total={total} />}
        {stage === 'done' && <Done product={product} pack={pack} email={email} close={close} />}
      </motion.div>
    </motion.div>
  );
}

const inputS = {
  flex: 1, width: '100%', padding: '10px 12px', background: 'var(--bg)', border: '1px solid var(--line)',
  color: 'var(--text)', fontFamily: MONO, fontSize: 12, outline: 'none', letterSpacing: '0.04em',
};

function Line({ k, v, pink }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', fontFamily: MONO, fontSize: 12 }}>
      <span style={{ color: 'var(--text-muted)' }}>{k}</span>
      <span style={{ color: pink ? 'var(--pink)' : 'var(--text)' }}>{v}</span>
    </div>
  );
}

const STEPS = [
  'INITIALIZING SECURE CHANNEL',
  'VERIFYING PAYMENT',
  'ALLOCATING NODES FROM POOL',
  'GENERATING CREDENTIALS',
  'DEPLOYMENT COMPLETE',
];

function Deploy({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= STEPS.length) { const t = setTimeout(onDone, 450); return () => clearTimeout(t); }
    const t = setTimeout(() => setN(n + 1), 520);
    return () => clearTimeout(t);
  }, [n, onDone]);
  return (
    <div style={{ padding: 'clamp(32px, 6vw, 64px)', minHeight: 320, fontFamily: MONO }}>
      <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', marginBottom: 24 }}>PROVISIONING SEQUENCE</div>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', opacity: i < n ? 1 : i === n ? 0.6 : 0.25, transition: 'opacity 0.3s' }}>
          <span style={{ color: i < n ? 'var(--pink)' : 'var(--text-faint)' }}>{i < n ? '✓' : i === n ? '▮' : '·'}</span>
          <span style={{ fontSize: 13, color: i <= n ? 'var(--text)' : 'var(--text-faint)' }}>{s}</span>
          {i < n && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-faint)' }}>OK</span>}
        </div>
      ))}
    </div>
  );
}

function Done({ product, pack, email, close }) {
  const creds = useMemo(() => {
    const A = 'abcdefghjkmnpqrstuvwxyz23456789';
    const rnd = (len) => Array.from({ length: len }, () => A[Math.floor(Math.random() * A.length)]).join('');
    return {
      host: 'gw.proxies.fo',
      port: 7000 + Math.floor(Math.random() * 2999),
      user: 'guest_' + rnd(6),
      pass: rnd(16),
    };
  }, [product]);
  const line = `${creds.host}:${creds.port}:${creds.user}:${creds.pass}`;
  const [copied, setCopied] = useState(false);

  return (
    <div style={{ padding: 'clamp(28px, 5vw, 56px)', fontFamily: 'var(--mono)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <span style={{ width: 28, height: 28, display: 'grid', placeItems: 'center', background: 'var(--pink)', color: '#fff', fontWeight: 700 }}>✓</span>
        <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(22px,4vw,32px)', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>Deployment Live</span>
      </div>
      <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 24, lineHeight: 1.7 }}>
        {'> '}{product.name} {pack.label} provisioned. Credentials sent to <span style={{ color: 'var(--text)' }}>{email}</span>.
      </p>

      <div style={{ fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--text-faint)', marginBottom: 8 }}>YOUR PROXY ENDPOINT</div>
      <div style={{ display: 'flex', border: '1px solid var(--line-bright)', background: 'var(--bg)' }}>
        <code style={{ flex: 1, padding: '14px 16px', fontSize: 12.5, color: 'var(--pink)', overflowX: 'auto', whiteSpace: 'nowrap' }}>{line}</code>
        <button onClick={() => { navigator.clipboard?.writeText(line); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
          style={{ padding: '0 18px', borderLeft: '1px solid var(--line-bright)', background: 'var(--pink)', color: '#fff', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em' }}>
          {copied ? 'COPIED' : 'COPY'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 28, flexWrap: 'wrap' }}>
        <button onClick={close} style={{ flex: 1, minWidth: 160, padding: '14px', background: 'var(--pink)', color: '#fff', fontWeight: 700, fontSize: 13, letterSpacing: '0.06em' }}>OPEN DASHBOARD →</button>
        <button onClick={close} style={{ padding: '14px 22px', border: '1px solid var(--line-bright)', color: 'var(--text-muted)', fontSize: 13, letterSpacing: '0.06em' }}>CLOSE</button>
      </div>
    </div>
  );
}
