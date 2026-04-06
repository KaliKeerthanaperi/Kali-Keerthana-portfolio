import { useEffect, useRef, useState } from 'react';

/**
 * TextScramble — cycles through role titles with a decode/scramble animation.
 * Characters randomly shuffle through glyphs before settling into the next word.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export default function TextScramble({ texts, interval = 3500, className = '' }) {
  const [display, setDisplay] = useState(texts[0] || '');
  const [colorIdx, setColorIdx] = useState(0);
  const currentRef = useRef(texts[0] || '');
  const idxRef = useRef(0);
  const frameRef = useRef(null);

  useEffect(() => {
    currentRef.current = texts[0] || '';
    setDisplay(texts[0] || '');
  }, [texts]);

  useEffect(() => {
    const scrambleTo = (newText) => {
      const oldText = currentRef.current;
      const length = Math.max(oldText.length, newText.length);
      const queue = [];
      for (let i = 0; i < length; i++) {
        const from = oldText[i] || '';
        const to = newText[i] || '';
        const start = Math.floor(Math.random() * 12);
        const end = start + Math.floor(Math.random() * 12) + 8;
        queue.push({ from, to, start, end, char: '' });
      }

      let frame = 0;
      const tick = () => {
        let complete = 0;
        let output = '';
        for (let i = 0; i < queue.length; i++) {
          const q = queue[i];
          if (frame >= q.end) {
            complete++;
            output += q.to;
          } else if (frame >= q.start) {
            q.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            output += q.char;
          } else {
            output += q.from;
          }
        }
        setDisplay(output);
        if (complete < queue.length) {
          frame++;
          frameRef.current = requestAnimationFrame(tick);
        } else {
          currentRef.current = newText;
        }
      };
      cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(tick);
    };

    const timer = setInterval(() => {
      idxRef.current = (idxRef.current + 1) % texts.length;
      setColorIdx(idxRef.current);
      scrambleTo(texts[idxRef.current]);
    }, interval);

    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frameRef.current);
    };
  }, [texts, interval]);

  const colors = ['var(--accent)', 'var(--cyan)', 'var(--emerald)', 'var(--amber)', 'var(--rose)'];

  return (
    <span className={`scramble ${className}`} style={{ color: colors[colorIdx % colors.length] }}>
      {display}
      <style jsx global>{`
        .scramble {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          letter-spacing: 0.06em;
          transition: color 0.6s ease;
        }
      `}</style>
    </span>
  );
}
