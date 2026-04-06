import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { href: '/', label: 'Home', num: '01' },
  { href: '/about', label: 'About', num: '02' },
  { href: '/projects', label: 'Work', num: '03' },
  { href: '/contact', label: 'Contact', num: '04' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [router.route]);

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      >
        <div className="nav__inner">
          <Link href="/" className="nav__logo" data-cursor>
            <span className="nav__logo-dot" />
            <span className="nav__logo-name">KK<span className="nav__logo-accent">.</span></span>
          </Link>

          <nav className="nav__links">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav__link ${router.pathname === link.href ? 'nav__link--active' : ''}`}
                data-cursor
              >
                <span className="nav__link-num">{link.num}</span>
                {link.label}
                {router.pathname === link.href && (
                  <motion.span
                    className="nav__dot"
                    layoutId="nav-indicator"
                    transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <a href="mailto:kakeerthanap@gmail.com" className="nav__cta" data-cursor>
            <span className="nav__cta-pulse" />
            Let&apos;s Talk
          </a>

          <button
            className={`nav__menu-btn ${menuOpen ? 'nav__menu-btn--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span />
          </button>
        </div>
      </motion.header>

      {/* ─── Fullscreen Mobile Menu ─── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-overlay"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 32px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 32px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 32px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="nav-overlay__links">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={link.href} className="nav-overlay__link">
                    <span className="nav-overlay__num">{link.num}</span>
                    <span className="nav-overlay__label">{link.label}</span>
                    <span className="nav-overlay__arrow">→</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="nav-overlay__footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a href="mailto:kakeerthanap@gmail.com">kakeerthanap@gmail.com</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: background 0.5s, backdrop-filter 0.5s, border-color 0.5s;
          border-bottom: 1px solid transparent;
        }
        .nav--scrolled {
          background: rgba(9,9,11,0.8);
          backdrop-filter: blur(20px) saturate(1.2);
          -webkit-backdrop-filter: blur(20px) saturate(1.2);
          border-bottom-color: var(--border);
        }
        .nav__inner {
          max-width: var(--cw);
          margin: 0 auto;
          padding: 0 clamp(24px, 5vw, 64px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }
        .nav__logo {
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 10;
        }
        .nav__logo-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 20px var(--accent-glow);
          animation: pulse-glow 3s ease-in-out infinite;
        }
        .nav__logo-name {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          letter-spacing: -0.03em;
        }
        .nav__logo-accent { color: var(--accent); }
        .nav__links {
          display: flex;
          gap: 8px;
        }
        .nav__link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 500;
          color: var(--text-m);
          padding: 8px 18px;
          border-radius: 100px;
          transition: color 0.3s, background 0.3s;
        }
        .nav__link:hover { color: var(--text-p); }
        .nav__link--active { color: var(--text-p); }
        .nav__link-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.55rem;
          opacity: 0.4;
          letter-spacing: 0.05em;
        }
        .nav__dot {
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 8px var(--accent-glow);
        }
        .nav__cta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--emerald);
          padding: 8px 20px;
          border-radius: 100px;
          border: 1px solid rgba(110,231,183,0.15);
          background: rgba(110,231,183,0.04);
          transition: all 0.4s var(--ease);
        }
        .nav__cta:hover {
          border-color: rgba(110,231,183,0.3);
          background: rgba(110,231,183,0.08);
          box-shadow: 0 0 20px rgba(110,231,183,0.1);
        }
        .nav__cta-pulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--emerald);
          box-shadow: 0 0 8px rgba(110,231,183,0.4);
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .nav__menu-btn {
          display: none;
          width: 28px;
          height: 20px;
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          z-index: 1001;
        }
        .nav__menu-btn span {
          display: block;
          width: 100%;
          height: 1.5px;
          background: var(--text-p);
          border-radius: 2px;
          position: absolute;
          left: 0;
          transition: all 0.4s var(--ease);
        }
        .nav__menu-btn span:nth-child(1) { top: 4px; }
        .nav__menu-btn span:nth-child(2) { bottom: 4px; width: 60%; }
        .nav__menu-btn--open span:nth-child(1) {
          top: 50%;
          transform: translateY(-50%) rotate(45deg);
        }
        .nav__menu-btn--open span:nth-child(2) {
          bottom: 50%;
          width: 100%;
          transform: translateY(50%) rotate(-45deg);
        }
        .nav-overlay {
          position: fixed;
          inset: 0;
          z-index: 999;
          background: var(--bg);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 clamp(32px, 8vw, 80px);
        }
        .nav-overlay__links {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .nav-overlay__link {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px 0;
          border-bottom: 1px solid var(--border);
          transition: all 0.3s;
        }
        .nav-overlay__link:hover {
          padding-left: 12px;
        }
        .nav-overlay__num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          color: var(--accent);
          letter-spacing: 0.05em;
          min-width: 28px;
        }
        .nav-overlay__label {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(2rem, 6vw, 3.5rem);
          font-weight: 700;
          letter-spacing: -0.04em;
        }
        .nav-overlay__arrow {
          margin-left: auto;
          color: var(--text-m);
          font-size: 1.2rem;
          transition: transform 0.3s, color 0.3s;
        }
        .nav-overlay__link:hover .nav-overlay__arrow {
          transform: translateX(8px);
          color: var(--accent);
        }
        .nav-overlay__footer {
          margin-top: 48px;
        }
        .nav-overlay__footer a {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          color: var(--text-m);
          letter-spacing: 0.02em;
          transition: color 0.3s;
        }
        .nav-overlay__footer a:hover { color: var(--accent); }
        @media (max-width: 768px) {
          .nav__links, .nav__cta { display: none; }
          .nav__menu-btn { display: block; }
        }
      `}</style>
    </>
  );
}
