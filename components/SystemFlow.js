import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
  { label: 'Discover', desc: 'Requirements · Stakeholder Alignment', icon: '◈', color: 'var(--accent)', hex: '#c4b5fd' },
  { label: 'Analyze', desc: 'SQL · Python · Data Validation', icon: '◇', color: 'var(--cyan)', hex: '#67e8f9' },
  { label: 'Validate', desc: 'UAT · Test Execution · QA', icon: '△', color: 'var(--emerald)', hex: '#6ee7b7' },
  { label: 'Visualize', desc: 'Power BI · Dashboards · KPIs', icon: '○', color: 'var(--amber)', hex: '#fcd34d' },
  { label: 'Ship', desc: 'Deploy · Monitor · Iterate', icon: '□', color: 'var(--rose)', hex: '#fda4af' },
];

export default function SystemFlow() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <div className="sf" ref={ref}>
      {steps.map((step, i) => (
        <motion.div
          key={step.label}
          className="sf__step"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="sf__icon-area">
            <motion.div
              className="sf__circle"
              style={{ '--c': step.hex }}
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2, type: 'spring', stiffness: 200, damping: 15 }}
            >
              <span className="sf__icon" style={{ color: step.color }}>{step.icon}</span>
            </motion.div>
            {i < steps.length - 1 && (
              <motion.div
                className="sf__connector"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </div>
          <span className="sf__num" style={{ color: step.color }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h4 className="sf__label">{step.label}</h4>
          <p className="sf__desc">{step.desc}</p>
        </motion.div>
      ))}

      <style jsx global>{`
        .sf {
          display: flex;
          justify-content: space-between;
          margin: 56px 0 0;
          position: relative;
        }
        .sf__step {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .sf__icon-area {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }
        .sf__circle {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
          background: var(--bg);
          box-shadow: 0 0 30px rgba(0,0,0,0.3);
        }
        .sf__circle::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1px solid var(--c);
          opacity: 0.15;
        }
        .sf__icon {
          font-size: 1.1rem;
        }
        .sf__connector {
          position: absolute;
          left: calc(50% + 28px);
          width: calc(100% - 56px);
          height: 1px;
          top: 26px;
          background: linear-gradient(to right, var(--border-h), rgba(196,181,253,0.04));
          transform-origin: left;
          z-index: 1;
        }
        .sf__num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.1em;
          margin-bottom: 6px;
          opacity: 0.5;
        }
        .sf__label {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.92rem;
          font-weight: 600;
          margin-bottom: 4px;
          letter-spacing: -0.01em;
        }
        .sf__desc {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          color: var(--text-m);
          max-width: 120px;
          line-height: 1.5;
        }
        @media (max-width: 768px) {
          .sf { flex-direction: column; gap: 28px; align-items: flex-start; }
          .sf__step { flex-direction: row; gap: 16px; text-align: left; }
          .sf__icon-area { width: auto; flex-direction: column; margin-bottom: 0; }
          .sf__connector { display: none; }
        }
      `}</style>
    </div>
  );
}
