const cols = {
  'PRODUCTS': ['ISP Proxies', 'Datacenter', 'Residential', 'Unlimited Res.', 'IPv6', 'Mobile (soon)'],
  'COMPANY': ['About', 'Blogs', 'Reseller', 'Careers', 'Contact'],
  'RESOURCES': ['Docs', 'API Reference', 'Status', 'Discord', 'Support'],
  'LEGAL': ['Terms', 'Privacy', 'Cookies', 'Acceptable Use'],
};

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line-bright)' }}>
      <div className="shell">
        {/* big wordmark */}
        <div style={{ padding: 'clamp(40px,7vw,80px) 0 40px', borderBottom: '1px solid var(--line)' }}>
          <img src="/brand-icon.png" alt="proxies.fo" width={56} height={56} style={{ display: 'block', borderRadius: 13, marginBottom: 24 }} />
          <div style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(56px, 16vw, 220px)', lineHeight: 0.85, letterSpacing: '-0.05em', textTransform: 'uppercase' }}>
            PROXIES<span style={{ color: 'var(--pink)' }}>.FO</span>
          </div>
        </div>

        {/* manifest cols */}
        <div className="foot-grid">
          <div style={{ paddingRight: 24 }}>
            <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 280 }}>
              {'// '}The leading proxy network — routing the next generation of web automation at scale.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
              {['X', 'TG', 'DC'].map(s => (
                <a key={s} href="#" style={{
                  width: 36, height: 36, display: 'grid', placeItems: 'center',
                  border: '1px solid var(--line)', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)',
                  transition: 'all 0.18s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--pink)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'var(--pink)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--line)'; }}
                >{s}</a>
              ))}
            </div>
          </div>

          {Object.entries(cols).map(([h, items]) => (
            <div key={h}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--pink)', marginBottom: 18 }}>{h}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                {items.map(i => (
                  <li key={i}>
                    <a href="#" style={{ fontFamily: 'var(--mono)', fontSize: 12.5, color: 'var(--text-muted)', transition: 'color 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                    >{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          padding: '24px 0', borderTop: '1px solid var(--line)',
          fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em', color: 'var(--text-faint)',
        }}>
          <span>© {new Date().getFullYear()} PROXIES.FO — ALL RIGHTS RESERVED</span>
          <span>● ALL SYSTEMS OPERATIONAL · 99% UPTIME</span>
        </div>
      </div>

      <style>{`
        .foot-grid {
          display: grid;
          grid-template-columns: 1.4fr repeat(4, 1fr);
          gap: 32px;
          padding: 48px 0;
        }
        @media (max-width: 860px) { .foot-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .foot-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}
