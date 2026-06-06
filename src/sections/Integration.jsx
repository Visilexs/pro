import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import DecodeText from '../components/DecodeText';

const ENDPOINT = 'gw.proxies.fo:7000';

const snippets = {
  cURL: `curl -x http://USER:PASS@${ENDPOINT} \\
     https://api.ipify.org?format=json`,
  Python: `import requests

proxies = {
  "http":  "http://USER:PASS@${ENDPOINT}",
  "https": "http://USER:PASS@${ENDPOINT}",
}
r = requests.get("https://api.ipify.org", proxies=proxies)
print(r.text)`,
  Node: `import fetch from "node-fetch";
import { HttpsProxyAgent } from "https-proxy-agent";

const agent = new HttpsProxyAgent(
  "http://USER:PASS@${ENDPOINT}"
);
const r = await fetch("https://api.ipify.org", { agent });
console.log(await r.text());`,
  PHP: `<?php
$ch = curl_init("https://api.ipify.org");
curl_setopt($ch, CURLOPT_PROXY, "${ENDPOINT}");
curl_setopt($ch, CURLOPT_PROXYUSERPWD, "USER:PASS");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
echo curl_exec($ch);`,
  Go: `proxyURL, _ := url.Parse("http://USER:PASS@${ENDPOINT}")
client := &http.Client{
  Transport: &http.Transport{Proxy: http.ProxyURL(proxyURL)},
}
resp, _ := client.Get("https://api.ipify.org")`,
};

const langs = Object.keys(snippets);

const responseLines = [
  { p: '> GET', t: 'https://api.ipify.org' },
  { p: '> via', t: ENDPOINT },
  { gap: true },
  { p: '< 200', t: 'OK · 412ms', ok: true },
  { p: '< exit', t: '188.43.214.77' },
  { p: '< geo', t: 'US / New York' },
  { p: '< asn', t: 'AS7922 · Comcast' },
  { p: '< type', t: 'RESIDENTIAL · clean' },
];

export default function Integration() {
  const [lang, setLang] = useState('cURL');
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const copy = () => {
    navigator.clipboard?.writeText(snippets[lang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section id="connect" style={{ borderTop: '1px solid var(--line-bright)', background: 'var(--surface)', padding: 'clamp(80px, 12vw, 140px) 0' }}>
      <div className="shell">
        <div ref={ref} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>[ 05 ] / INTEGRATION</div>
            <h2 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(30px, 5vw, 58px)', letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
              <DecodeText text="CONNECT IN ONE LINE" />
            </h2>
          </div>
          <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-faint)', maxWidth: 300, lineHeight: 1.6 }}>
            {'// '}drop-in for any stack. HTTP/HTTPS/SOCKS5 with user:pass or IP auth.
          </p>
        </div>

        <div className="int-grid">
          {/* code panel */}
          <div style={{ border: '1px solid var(--line-bright)', background: 'var(--bg)', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            {/* tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--line)', overflowX: 'auto' }}>
              {langs.map(l => (
                <button key={l} onClick={() => setLang(l)} style={{
                  fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.06em', padding: '12px 18px',
                  color: lang === l ? 'var(--text)' : 'var(--text-faint)',
                  background: lang === l ? 'var(--panel)' : 'transparent',
                  borderBottom: lang === l ? '2px solid var(--pink)' : '2px solid transparent',
                  whiteSpace: 'nowrap', transition: 'color 0.15s',
                }}>{l}</button>
              ))}
              <button onClick={copy} style={{
                marginLeft: 'auto', flexShrink: 0, fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em',
                padding: '12px 18px', color: copied ? 'var(--pink)' : 'var(--text-faint)', borderLeft: '1px solid var(--line)',
              }}>{copied ? 'COPIED ✓' : 'COPY'}</button>
            </div>
            {/* code */}
            <AnimatePresence mode="wait">
              <motion.pre key={lang}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
                style={{
                  margin: 0, padding: 'clamp(18px, 2.5vw, 28px)', overflowX: 'auto',
                  fontFamily: 'var(--mono)', fontSize: 12.5, lineHeight: 1.7, color: 'var(--text)', flex: 1,
                }}
              >
                <code style={{ whiteSpace: 'pre' }}>{colorize(snippets[lang])}</code>
              </motion.pre>
            </AnimatePresence>
            <div className="hazard" style={{ height: 5 }} />
          </div>

          {/* live request panel */}
          <div style={{ border: '1px solid var(--line)', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--text-faint)' }}>LIVE REQUEST</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--pink)' }} className="caret">●</span>
            </div>
            <div style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 9, flex: 1 }}>
              {responseLines.map((l, i) => l.gap ? <div key={i} style={{ height: 6 }} /> : (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -8 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.12 }}
                  style={{ display: 'flex', gap: 12, fontFamily: 'var(--mono)', fontSize: 12.5 }}
                >
                  <span style={{ color: l.ok ? 'var(--pink)' : 'var(--text-faint)', minWidth: 48 }}>{l.p}</span>
                  <span style={{ color: l.ok ? 'var(--pink)' : 'var(--text)' }}>{l.t}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .int-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 18px;
          align-items: stretch;
        }
        @media (max-width: 860px) { .int-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

/* lightweight monospace token highlight — pink for strings/URLs, faint for comments */
function colorize(code) {
  const parts = code.split(/(USER:PASS|https?:\/\/[^\s"')]+|"[^"]*"|#.*|\/\/.*|<\?php)/g);
  return parts.map((p, i) => {
    if (p === 'USER:PASS') return <span key={i} style={{ color: 'var(--pink)' }}>{p}</span>;
    if (/^https?:\/\//.test(p)) return <span key={i} style={{ color: 'var(--pink)' }}>{p}</span>;
    if (/^"/.test(p)) return <span key={i} style={{ color: 'var(--pink)' }}>{p}</span>;
    if (/^(#|\/\/)/.test(p)) return <span key={i} style={{ color: 'var(--text-faint)' }}>{p}</span>;
    if (p === '<?php') return <span key={i} style={{ color: 'var(--text-faint)' }}>{p}</span>;
    return <span key={i}>{p}</span>;
  });
}
