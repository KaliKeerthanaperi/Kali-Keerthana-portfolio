import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function TextReveal({ text, tag = 'h2', className = '', delay = 0, stagger = 0.04 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const Tag = tag;
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.3em' }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.06em' }}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '110%', rotate: 3 }}
            animate={inView ? { y: '0%', rotate: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function TextRevealChar({ text, tag = 'h2', className = '', delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const Tag = tag;
  const chars = text.split('');

  return (
    <Tag ref={ref} className={className}>
      {chars.map((char, i) => (
        <span
          key={i}
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}
        >
          <motion.span
            style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
            initial={{ y: '100%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.02,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeInView({ children, delay = 0, className = '', direction = 'up' }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const dirs = { up: { y: 40 }, down: { y: -40 }, left: { x: 50 }, right: { x: -50 } };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...dirs[direction] }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxSection({ children, className = '', speed = 0.3 }) {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ y: 60 * speed }}
      whileInView={{ y: -60 * speed }}
      viewport={{ once: false, amount: 0 }}
      transition={{ duration: 0, ease: 'linear' }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        visible: { transition: { staggerChildren: 0.08, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};
