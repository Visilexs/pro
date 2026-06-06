import { useRef, useEffect } from 'react';
import { useTheme } from '../theme/ThemeContext';

/*
 * NetworkField — a live signal-routing canvas.
 * Nodes scattered across the plane; packets ("signals") travel the edges
 * between them as moving pink pulses. This is the site's core metaphor:
 * traffic being routed anonymously through a proxy mesh.
 */
export default function NetworkField({ density = 1, opacity = 1 }) {
  const ref = useRef(null);
  const { theme } = useTheme() || { theme: 'dark' };

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cs = getComputedStyle(document.documentElement);
    const lineCol = cs.getPropertyValue('--net-line').trim() || 'rgba(255,255,255,0.06)';
    const nodeCol = cs.getPropertyValue('--net-node').trim() || 'rgba(255,255,255,0.32)';
    let raf, w, h, dpr;
    let nodes = [], edges = [], packets = [];

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(8, Math.round((w * h) / 38000 * density));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() > 0.82 ? 2.4 : 1.3,
        hub: Math.random() > 0.82,
        ph: Math.random() * Math.PI * 2,
      }));

      // connect each node to nearest few — a sparse mesh
      edges = [];
      nodes.forEach((n, i) => {
        const dists = nodes
          .map((m, j) => ({ j, d: Math.hypot(n.x - m.x, n.y - m.y) }))
          .filter(o => o.j !== i)
          .sort((a, b) => a.d - b.d)
          .slice(0, 2);
        dists.forEach(({ j, d }) => {
          if (d < 280 && !edges.some(e => (e.a === j && e.b === i)))
            edges.push({ a: i, b: j });
        });
      });

      packets = edges.map((e, i) => ({
        e: i,
        t: Math.random(),
        speed: 0.0016 + Math.random() * 0.0026,
        live: Math.random() > 0.45,
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);

      // edges
      ctx.lineWidth = 1;
      edges.forEach(({ a, b }) => {
        const A = nodes[a], B = nodes[b];
        ctx.strokeStyle = lineCol;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
      });

      // packets travelling the edges
      packets.forEach(p => {
        if (!p.live) return;
        const e = edges[p.e];
        const A = nodes[e.a], B = nodes[e.b];
        p.t += p.speed;
        if (p.t > 1) { p.t = 0; if (Math.random() > 0.6) p.live = Math.random() > 0.3; }
        const x = A.x + (B.x - A.x) * p.t;
        const y = A.y + (B.y - A.y) * p.t;
        // trailing glow
        const trail = 0.12;
        const tx = A.x + (B.x - A.x) * Math.max(0, p.t - trail);
        const ty = A.y + (B.y - A.y) * Math.max(0, p.t - trail);
        const grad = ctx.createLinearGradient(tx, ty, x, y);
        grad.addColorStop(0, 'rgba(249,1,142,0)');
        grad.addColorStop(1, 'rgba(249,1,142,0.9)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = 'rgba(249,1,142,1)';
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });

      // nodes
      const time = reduce ? 0 : performance.now() / 1000;
      nodes.forEach(n => {
        const pulse = n.hub ? 0.5 + 0.5 * Math.sin(time * 1.5 + n.ph) : 1;
        if (n.hub) {
          ctx.fillStyle = `rgba(249,1,142,${0.10 * pulse})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 7 + pulse * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = n.hub ? 'rgba(249,1,142,0.95)' : nodeCol;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduce) raf = requestAnimationFrame(frame);
    }

    build();
    frame();
    const onResize = () => { build(); if (reduce) frame(); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [density, theme]);

  return (
    <canvas
      ref={ref}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity, pointerEvents: 'none' }}
      aria-hidden="true"
    />
  );
}
