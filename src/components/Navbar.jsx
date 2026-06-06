import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCheckout } from '../checkout/Checkout';
import { useTheme } from '../theme/ThemeContext';

function ThemeToggle({ compact }) {
  const { theme, toggle } = useTheme();
  return (
    <button onClick={toggle} aria-label="Toggle theme"
      style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: compact ? '12px 0' : '0 18px',
        fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.08em',
        color: 'var(--text-muted)', borderLeft: compact ? 'none' : '1px solid var(--line)',
        transition: 'color 0.18s',
      }}
      onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
    >
      {theme === 'dark' ? '☾' : '☀'} {theme === 'dark' ? 'DARK' : 'LIGHT'}
    </button>
  );
}

const links = [
  { label: 'PRODUCTS', href: '#products' },
  { label: 'NETWORK', href: '#features' },
  { label: 'PRICING', href: '#pricing' },
  { label: 'SIGNALS', href: '#signals' },
];

function Clock() {
  const [t, setT] = useState('--:--:--');
  useEffect(() => {
    const tick = () => setT(new Date().toUTCString().slice(17, 25));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{t} UTC</span>;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { launch } = useCheckout();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* top status strip */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 101,
        height: 26, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 var(--gutter)', borderBottom: '1px solid var(--line)',
        background: 'var(--bg)', fontFamily: 'var(--mono)', fontSize: 10.5,
        letterSpacing: '0.1em', color: 'var(--text-faint)', textTransform: 'uppercase',
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--pink)', boxShadow: '0 0 8px var(--pink)' }} />
          NET.STATUS — OPERATIONAL · 99% UPTIME
        </span>
        <span className="hide-sm"><Clock /></span>
        <span>NODES 86,402,118 · 150 GEO</span>
      </div>

      {/* main bar */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 26, left: 0, right: 0, zIndex: 100,
          borderBottom: '1px solid var(--line)',
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          transition: 'background 0.3s',
        }}
      >
        <div style={{
          display: 'flex', alignItems: 'stretch', justifyContent: 'space-between',
          padding: '0 var(--gutter)', height: 56,
        }}>
          {/* logo block */}
          <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <img src="/brand-icon.png" alt="proxies.fo" width={28} height={28} style={{ display: 'block', borderRadius: 7 }} />
            <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em' }}>
              proxies<span style={{ color: 'var(--pink)' }}>.fo</span>
            </span>
          </a>

          {/* center links */}
          <div className="hide-md" style={{ display: 'flex', alignItems: 'stretch' }}>
            {links.map((l, i) => (
              <a key={l.label} href={l.href} style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '0 22px',
                fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.08em',
                color: 'var(--text-muted)', borderLeft: '1px solid var(--line)',
                transition: 'color 0.18s, background 0.18s',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.background = 'var(--panel)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
              >
                <span style={{ color: 'var(--pink)', fontSize: 10 }}>{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hide-md" style={{ display: 'flex', alignItems: 'stretch' }}>
            <ThemeToggle />
            <a href="#" style={{
              display: 'flex', alignItems: 'center', padding: '0 20px',
              fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.08em',
              color: 'var(--text-muted)', borderLeft: '1px solid var(--line)',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >LOG_IN</a>
            <motion.button onClick={() => launch()} whileHover={{ backgroundColor: 'var(--pink)' }}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '0 24px',
                fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em',
                color: '#fff', borderLeft: '1px solid var(--line)',
                background: 'var(--pink)',
              }}
            >
              GET_STARTED <span className="caret">_</span>
            </motion.button>
          </div>

          {/* mobile */}
          <button className="show-md" onClick={() => setOpen(o => !o)}
            style={{ padding: '0 4px', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text)', letterSpacing: '0.1em' }}>
            {open ? '[ CLOSE ]' : '[ MENU ]'}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: '82px 0 0 0', zIndex: 99,
              background: 'var(--bg)', padding: 'var(--gutter)',
              display: 'flex', flexDirection: 'column',
            }}
          >
            {links.map((l, i) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                style={{
                  display: 'flex', alignItems: 'baseline', gap: 16,
                  padding: '22px 0', borderBottom: '1px solid var(--line)',
                  fontFamily: 'var(--display)', fontWeight: 600, fontSize: 32, letterSpacing: '-0.02em',
                }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--pink)' }}>{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            ))}
            <button onClick={() => { setOpen(false); launch(); }} className="hazard" style={{
              marginTop: 28, padding: '18px', textAlign: 'center',
              fontFamily: 'var(--mono)', fontWeight: 700, color: '#fff',
              background: 'var(--pink)', letterSpacing: '0.1em',
            }}>GET_STARTED →</button>
            <div style={{ marginTop: 20, borderTop: '1px solid var(--line)' }}>
              <ThemeToggle compact />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) { .hide-md { display: none !important; } }
        @media (min-width: 901px) { .show-md { display: none !important; } }
        @media (max-width: 560px) { .hide-sm { display: none !important; } }
      `}</style>
    </>
  );
}
