import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#____ABCDEF0123456789';

/*
 * DecodeText — resolves from random glyphs into the target string when
 * scrolled into view. The signature "stream decrypting" reveal.
 */
export default function DecodeText({ text, as = 'span', speed = 1, className, style }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  const [display, setDisplay] = useState(() => text);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setDisplay(text); return; }

    let frame = 0;
    const total = text.length;
    let raf;
    const step = () => {
      const revealed = (frame / (3 / speed));
      let out = '';
      for (let i = 0; i < total; i++) {
        const ch = text[i];
        if (ch === ' ') { out += ' '; continue; }
        if (i < revealed) out += ch;
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(out);
      frame++;
      if (revealed < total) raf = requestAnimationFrame(step);
      else setDisplay(text);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, speed]);

  const Tag = as;
  return (
    <Tag ref={ref} className={className} style={style}>{display}</Tag>
  );
}
