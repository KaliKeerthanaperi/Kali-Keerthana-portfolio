import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const metrics = [
  { value: 5, suffix: '+', label: 'Years\nExperience', color: 'var(--accent)', hex: '#c4b5fd' },
  { value: 100, suffix: '%', label: 'UAT Pass\nRate', color: 'var(--emerald)', hex: '#6ee7b7' },
  { value: 30, suffix: '+', label: 'Dashboards\nBuilt', color: 'var(--cyan)', hex: '#67e8f9' },
  { value: 4, suffix: '', label: 'Enterprise\nSystems', color: 'var(--amber)', hex: '#fcd34d' },
];

function CountUp({ target, suffix, active }) {
  const [val, setVal] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (!active) return;
    let start = null;
    const dur = 2200;
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(ease * target));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [active, target]);

  return <>{active ? val : 0}{suffix}</>;
}

export default function MetricGrid() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div className="mg" ref={ref}>
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          className="mg__card"
          initial={{ opacity: 0, y: 50, scale: 0.92 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mg__ring" style={{ '--ring-color': m.hex }}>
            <span className="mg__value" style={{ color: m.color }}>
              <CountUp target={m.value} suffix={m.suffix} active={inView} />
            </span>
          </div>
          <span className="mg__label">{m.label}</span>
          <div className="mg__glow" style={{ background: m.hex }} />
        </motion.div>
      ))}

      <style jsx global>{`
        .mg {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-top: 48px;
        }
        .mg__card {
          text-align: center;
          padding: 40px 20px 32px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          position: relative;
          overflow: hidden;
          transition: border-color 0.5s, transform 0.5s, box-shadow 0.5s;
        }
        .mg__card:hover {
          border-color: var(--border-h);
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        .mg__ring {
          width: 80px;
          height: 80px;
          margin: 0 auto 16px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.04);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: radial-gradient(circle at center, rgba(255,255,255,0.02) 0%, transparent 70%);
        }
        .mg__ring::after {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: var(--ring-color);
          animation: spin-slow 4s linear infinite;
          opacity: 0.4;
        }
        .mg__value {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.8rem;
          font-weight: 700;
          letter-spacing: -0.04em;
        }
        .mg__label {
          font-size: 0.72rem;
          color: var(--text-m);
          letter-spacing: 0.04em;
          white-space: pre-line;
          line-height: 1.5;
          text-transform: uppercase;
          font-family: 'JetBrains Mono', monospace;
        }
        .mg__glow {
          position: absolute;
          bottom: 0;
          left: 30%;
          right: 30%;
          height: 1px;
          opacity: 0;
          filter: blur(8px);
          transition: opacity 0.5s;
        }
        .mg__card:hover .mg__glow { opacity: 0.5; }
        @media (max-width: 768px) {
          .mg { grid-template-columns: repeat(2, 1fr); gap: 12px; }
          .mg__card { padding: 28px 16px 24px; }
          .mg__ring { width: 64px; height: 64px; }
          .mg__value { font-size: 1.4rem; }
        }
      `}</style>
    </div>
  );
}
