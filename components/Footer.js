import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiArrowUpRight } from 'react-icons/fi';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ft">
      <div className="container">
        {/* ── Big CTA ── */}
        <div className="ft__cta">
          <motion.span
            className="ft__cta-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {`//`} HAVE A PROJECT IN MIND?
          </motion.span>
          <motion.h2
            className="ft__cta-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Let&apos;s work{' '}
            <span className="gradient-text">together</span>
          </motion.h2>
          <motion.a
            href="mailto:kakeerthanap@gmail.com"
            className="btn btn--primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            data-cursor
          >
            Get in Touch <FiArrowUpRight size={16} />
          </motion.a>
        </div>

        <div className="ft__line" />

        <div className="ft__grid">
          <div className="ft__brand">
            <div className="ft__logo">
              <span className="ft__dot" />
              <span className="ft__name">Kali Keerthana Peri</span>
            </div>
            <p className="ft__tagline">Product Analyst crafting clarity from complexity.</p>
          </div>
          <div className="ft__col">
            <span className="ft__head">Navigation</span>
            <Link href="/" data-cursor>Home</Link>
            <Link href="/about" data-cursor>About</Link>
            <Link href="/projects" data-cursor>Work</Link>
            <Link href="/contact" data-cursor>Contact</Link>
          </div>
          <div className="ft__col">
            <span className="ft__head">Connect</span>
            <a href="mailto:kakeerthanap@gmail.com" data-cursor><FiMail size={12} /> Email</a>
            <a href="https://linkedin.com/in/kali-keerthana" target="_blank" rel="noopener noreferrer" data-cursor><FiLinkedin size={12} /> LinkedIn</a>
          </div>
        </div>

        <div className="ft__bottom">
          <span>&copy; {year} Kali Keerthana Peri</span>
          <span className="ft__status">
            <span className="ft__status-dot" />
            Available for opportunities
          </span>
        </div>
      </div>

      <style jsx global>{`
        .ft {
          border-top: 1px solid var(--border);
          background: var(--bg-s);
          padding-bottom: 40px;
        }
        .ft__cta {
          text-align: center;
          padding: 80px 0 64px;
        }
        .ft__cta-label {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--text-m);
          margin-bottom: 20px;
        }
        .ft__cta-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1.1;
          margin-bottom: 32px;
          max-width: 560px;
          margin-left: auto;
          margin-right: auto;
        }
        .ft__line {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin-bottom: 40px;
        }
        .ft__grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 40px;
          padding-bottom: 40px;
        }
        .ft__logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .ft__dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 14px var(--accent-glow);
        }
        .ft__name {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: -0.02em;
        }
        .ft__tagline {
          color: var(--text-s);
          font-size: 0.88rem;
          line-height: 1.6;
          max-width: 280px;
        }
        .ft__head {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--text-m);
          margin-bottom: 18px;
        }
        .ft__col a {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-s);
          font-size: 0.86rem;
          padding: 6px 0;
          transition: color 0.2s, transform 0.2s;
        }
        .ft__col a:hover {
          color: var(--text-p);
          transform: translateX(4px);
        }
        .ft__bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 24px;
          border-top: 1px solid var(--border);
          font-size: 0.72rem;
          color: var(--text-m);
        }
        .ft__status {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--emerald);
        }
        .ft__status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--emerald);
          box-shadow: 0 0 8px rgba(110,231,183,0.4);
          animation: pulse-glow 2.5s ease-in-out infinite;
        }
        @media (max-width: 768px) {
          .ft__grid { grid-template-columns: 1fr; gap: 32px; }
          .ft__bottom { flex-direction: column; gap: 12px; text-align: center; }
          .ft__cta { padding: 56px 0 48px; }
        }
      `}</style>
    </footer>
  );
}
