import { motion } from 'framer-motion';

export default function Marquee({ items, speed = 30, reverse = false, separator = '✦' }) {
  const content = [...items, ...items, ...items];

  return (
    <div className="mq">
      <motion.div
        className="mq__track"
        animate={{ x: reverse ? ['0%', '33.333%'] : ['0%', '-33.333%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        {content.map((item, i) => (
          <span key={i} className="mq__item">
            {item}
            <span className="mq__sep">{separator}</span>
          </span>
        ))}
      </motion.div>

      <style jsx global>{`
        .mq {
          overflow: hidden;
          width: 100%;
          padding: 20px 0;
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }
        .mq__track {
          display: flex;
          white-space: nowrap;
          width: max-content;
        }
        .mq__item {
          display: inline-flex;
          align-items: center;
          gap: 20px;
          padding: 0 20px;
          font-size: clamp(0.88rem, 2vw, 1.2rem);
          font-weight: 500;
          color: var(--text-m);
          letter-spacing: -0.01em;
          transition: color 0.3s;
          flex-shrink: 0;
        }
        .mq__sep {
          color: var(--accent);
          font-size: 0.45em;
          opacity: 0.35;
        }
      `}</style>
    </div>
  );
}

export function HeroMarquee({ items, speed = 50 }) {
  const content = [...items, ...items, ...items];

  return (
    <div className="hm">
      <motion.div
        className="hm__track"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        {content.map((item, i) => (
          <span key={i} className="hm__item">
            {item}
          </span>
        ))}
      </motion.div>

      <style jsx global>{`
        .hm {
          overflow: hidden;
          width: 100%;
          mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
        }
        .hm__track {
          display: flex;
          white-space: nowrap;
          width: max-content;
        }
        .hm__item {
          display: inline-block;
          padding: 0 clamp(16px, 3vw, 40px);
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(3rem, 8vw, 6.5rem);
          font-weight: 700;
          letter-spacing: -0.05em;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.06);
          flex-shrink: 0;
          transition: all 0.5s;
          line-height: 1.2;
        }
      `}</style>
    </div>
  );
}
