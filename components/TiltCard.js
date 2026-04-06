import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * TiltCard — wraps any content with a 3D perspective tilt + spotlight effect.
 * Mouse position drives rotateX/Y and a radial gradient spotlight.
 */
export default function TiltCard({ children, className = '', style = {}, glowColor = '196,181,253' }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 16;  // max 8deg tilt
    const rx = (0.5 - y) * 16;
    setTilt({ rx, ry, x: x * 100, y: y * 100 });
  };

  const handleEnter = () => setHovering(true);
  const handleLeave = () => {
    setHovering(false);
    setTilt({ rx: 0, ry: 0, x: 50, y: 50 });
  };

  return (
    <motion.div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{
        ...style,
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25, mass: 0.5 }}
    >
      {children}

      {/* Spotlight overlay */}
      <div
        className="tilt-card__spot"
        style={{
          opacity: hovering ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.x}% ${tilt.y}%, rgba(${glowColor},0.1) 0%, transparent 60%)`,
        }}
      />

      {/* Edge shine */}
      <div
        className="tilt-card__shine"
        style={{
          opacity: hovering ? 0.4 : 0,
          background: `linear-gradient(${105 + tilt.ry * 2}deg, rgba(255,255,255,0.08) 0%, transparent 50%)`,
        }}
      />

      <style jsx global>{`
        .tilt-card {
          position: relative;
          will-change: transform;
          transform-style: preserve-3d;
        }
        .tilt-card__spot {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          transition: opacity 0.4s;
          z-index: 3;
        }
        .tilt-card__shine {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          transition: opacity 0.4s;
          z-index: 3;
        }
      `}</style>
    </motion.div>
  );
}
