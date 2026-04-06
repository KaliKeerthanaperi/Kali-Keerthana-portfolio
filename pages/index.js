import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Head from 'next/head';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import TextReveal, { TextRevealChar, FadeInView } from '../components/TextReveal';
import Marquee, { HeroMarquee } from '../components/Marquee';
import MetricGrid from '../components/MetricGrid';
import SystemFlow from '../components/SystemFlow';
import TiltCard from '../components/TiltCard';
import MagneticButton from '../components/MagneticButton';

const NeuralNetwork = dynamic(() => import('../components/NeuralNetwork'), { ssr: false });
const TextScramble = dynamic(() => import('../components/TextScramble'), { ssr: false });
const ConstellationViz = dynamic(() => import('../components/ConstellationViz'), { ssr: false });

/* ── Data ── */
const skills = [
  'SQL', 'Power BI', 'Python', 'UAT Testing', 'Jira', 'Tableau',
  'Data Modeling', 'DAX', 'Agile/Scrum', 'Confluence', 'Oracle',
  'PostgreSQL', 'Excel', 'Vertex Tax', 'GCP', 'R',
];

const heroWords = [
  'DATA ANALYST', 'UAT SPECIALIST', 'BI ARCHITECT',
  'QUALITY ADVOCATE', 'PRODUCT STRATEGIST',
];

const previews = [
  {
    tag: 'Enterprise ERP',
    title: 'Tax Engine Validation System',
    desc: 'End-to-end UAT framework for multi-jurisdiction tax compliance across enterprise ERP.',
    metrics: ['99.8% accuracy', '12 jurisdictions', '40% faster'],
    color: 'var(--accent)',
    hex: '#c4b5fd',
  },
  {
    tag: 'BI & Analytics',
    title: 'Executive Dashboard Suite',
    desc: 'Power BI dashboards tracking testing KPIs, product health, and defect resolution velocity.',
    metrics: ['30+ dashboards', '5 teams served', '60% faster decisions'],
    color: 'var(--cyan)',
    hex: '#67e8f9',
  },
  {
    tag: 'Data Pipeline',
    title: 'Data Quality Framework',
    desc: 'SQL-driven validation pipeline catching anomalies pre-release, reducing post-deploy defects.',
    metrics: ['70% fewer defects', '500+ queries', 'Automated alerts'],
    color: 'var(--emerald)',
    hex: '#6ee7b7',
  },
];

const heroRoles = [
  'DATA ANALYST',
  'UAT SPECIALIST',
  'BI ARCHITECT',
  'QUALITY ADVOCATE',
  'PRODUCT STRATEGIST',
];

/* ── Work Card with 3D tilt ── */
function WorkCard({ p, i }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const glowColors = { '#c4b5fd': '196,181,253', '#67e8f9': '103,232,249', '#6ee7b7': '110,231,183' };
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <TiltCard className="wk" glowColor={glowColors[p.hex] || '196,181,253'}>
        <div className="wk__head">
          <span className="wk__tag" style={{ color: p.color }}>{p.tag}</span>
          <span className="wk__num" style={{ color: p.color }}>
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="wk__title">{p.title}</h3>
        <p className="wk__desc">{p.desc}</p>
        <div className="wk__metrics">
          {p.metrics.map(m => (
            <span key={m} className="wk__metric">{m}</span>
          ))}
        </div>
        <div className="wk__glow" style={{ '--gc': p.hex }} />
      </TiltCard>

      <style jsx global>{`
        .wk {
          position: relative;
          padding: 32px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          overflow: hidden;
          transition: border-color 0.5s, box-shadow 0.5s;
          cursor: default;
          height: 100%;
        }
        .wk:hover {
          border-color: var(--border-h);
          box-shadow: 0 24px 60px rgba(0,0,0,0.35);
        }
        .wk__head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .wk__tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }
        .wk__num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1.6rem;
          font-weight: 700;
          opacity: 0.12;
          letter-spacing: -0.04em;
        }
        .wk__title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.15rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }
        .wk__desc {
          font-size: 0.86rem;
          color: var(--text-s);
          line-height: 1.65;
          margin-bottom: 20px;
        }
        .wk__metrics {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .wk__metric {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          padding: 5px 14px;
          border-radius: 100px;
          background: rgba(255,255,255,0.025);
          color: var(--text-s);
          border: 1px solid var(--border);
          letter-spacing: 0.02em;
        }
        .wk__glow {
          position: absolute;
          bottom: -1px;
          left: 15%;
          right: 15%;
          height: 2px;
          background: var(--gc);
          opacity: 0;
          filter: blur(10px);
          transition: opacity 0.5s;
        }
        .wk:hover .wk__glow { opacity: 0.5; }
      `}</style>
    </motion.div>
  );
}

/* ════════════════════ PAGE ════════════════════ */
export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
  const [vizRef, vizInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <Head>
        <title>Kali Keerthana Peri — Product Analyst & Data Storyteller</title>
        <meta name="description" content="Product Analyst with 5+ years in UAT, data analysis, and enterprise system quality." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* ═══════════════ HERO ═══════════════ */}
      <motion.section className="hero" style={{ opacity: heroOpacity, scale: heroScale }}>
        <NeuralNetwork />
        <div className="container hero__inner">
          <motion.div className="hero__content">
            <motion.div
              className="hero__badge"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="hero__badge-dot" />
              <span>Product Analyst</span>
              <span className="hero__badge-sep">·</span>
              <span>Dallas, TX</span>
            </motion.div>

            <div className="hero__name">
              <TextRevealChar
                text="Kali Keerthana"
                tag="h1"
                className="hero__title"
                delay={0.6}
              />
              <TextRevealChar
                text="Peri"
                tag="h1"
                className="hero__title hero__title--gradient"
                delay={1.0}
              />
            </div>

            {/* Scrambling role text */}
            <motion.div
              className="hero__role"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <span className="hero__role-prefix">{'// '}</span>
              <TextScramble texts={heroRoles} interval={3000} className="hero__role-text" />
            </motion.div>

            <motion.p
              className="hero__tagline"
              initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Turning enterprise testing chaos into structured quality frameworks.
              Raw data into executive-level insights. Complexity into clarity.
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
            >
              <MagneticButton strength={0.3}>
                <Link href="/projects" className="btn btn--primary" data-cursor>
                  View My Work <FiArrowRight />
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.3}>
                <Link href="/about" className="btn btn--ghost" data-cursor>
                  About Me
                </Link>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="hero__scroll"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
          >
            <motion.span
              className="hero__scroll-line"
              animate={{ scaleY: [0, 1, 0], opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="hero__scroll-text">Scroll to explore</span>
          </motion.div>
        </div>

        <style jsx global>{`
          .hero {
            position: relative;
            min-height: 100vh;
            display: flex;
            align-items: center;
            overflow: hidden;
          }
          .hero__inner {
            position: relative;
            z-index: 2;
            padding-top: 140px;
            padding-bottom: 60px;
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            justify-content: center;
          }
          .hero__content {
            max-width: 760px;
          }
          .hero__badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.72rem;
            color: var(--text-s);
            letter-spacing: 0.06em;
            margin-bottom: 36px;
            padding: 8px 20px 8px 14px;
            border-radius: 100px;
            border: 1px solid var(--border);
            background: rgba(255,255,255,0.02);
            backdrop-filter: blur(12px);
          }
          .hero__badge-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: var(--emerald);
            box-shadow: 0 0 12px rgba(110,231,183,0.4);
            animation: pulse-glow 2s ease-in-out infinite;
          }
          .hero__badge-sep { color: var(--text-m); }
          .hero__name { margin-bottom: 16px; }
          .hero__title {
            font-family: 'Space Grotesk', sans-serif;
            font-size: clamp(3rem, 7vw, 5.5rem);
            font-weight: 700;
            letter-spacing: -0.05em;
            line-height: 1.05;
          }
          .hero__title--gradient {
            background: linear-gradient(135deg, var(--accent), #a78bfa, var(--cyan));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .hero__role {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 28px;
            font-family: 'JetBrains Mono', monospace;
            font-size: clamp(0.85rem, 1.8vw, 1.1rem);
            letter-spacing: 0.08em;
          }
          .hero__role-prefix {
            color: var(--text-m);
            font-weight: 400;
          }
          .hero__role-text {
            font-size: inherit;
            letter-spacing: inherit;
          }
          .hero__tagline {
            font-size: clamp(1rem, 1.5vw, 1.12rem);
            color: var(--text-s);
            line-height: 1.75;
            max-width: 520px;
            margin-bottom: 40px;
          }
          .hero__actions {
            display: flex;
            gap: 16px;
            flex-wrap: wrap;
          }
          .hero__scroll {
            position: absolute;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
          }
          .hero__scroll-line {
            width: 1px;
            height: 56px;
            background: linear-gradient(to bottom, var(--accent), rgba(196,181,253,0.1));
            transform-origin: top;
          }
          .hero__scroll-text {
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.55rem;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: var(--text-m);
          }
          @media (max-width: 768px) {
            .hero__scroll { display: none; }
          }
        `}</style>
      </motion.section>

      {/* ═══════════════ MARQUEE ═══════════════ */}
      <section className="strip">
        <HeroMarquee items={heroWords} speed={50} />
        <style jsx global>{`
          .strip {
            padding: 32px 0;
            border-top: 1px solid var(--border);
            border-bottom: 1px solid var(--border);
            background: var(--bg-s);
          }
        `}</style>
      </section>

      {/* ═══════════════ METRICS ═══════════════ */}
      <section className="section">
        <div className="container">
          <FadeInView>
            <span className="section-label">At a Glance</span>
          </FadeInView>
          <TextReveal text="Numbers that define impact" className="section-title" delay={0.1} />
          <MetricGrid />
        </div>
      </section>

      {/* ═══════════════ PROCESS ═══════════════ */}
      <section className="section" style={{ background: 'var(--bg-s)' }}>
        <div className="container">
          <FadeInView>
            <span className="section-label">Methodology</span>
          </FadeInView>
          <TextReveal text="A systematic approach to quality" className="section-title" delay={0.1} />
          <FadeInView delay={0.2}>
            <p className="section-subtitle">
              From requirements to deployment — five distinct phases ensuring nothing is left to chance.
            </p>
          </FadeInView>
          <SystemFlow />
        </div>
      </section>

      {/* ═══════════════ SKILLS TICKER ═══════════════ */}
      <section style={{ padding: '40px 0' }}>
        <Marquee items={skills} speed={25} />
        <Marquee items={[...skills].reverse()} speed={30} reverse />
      </section>

      {/* ═══════════════ CONSTELLATION ═══════════════ */}
      <section className="section" ref={vizRef} style={{ background: 'var(--bg-s)' }}>
        <div className="container">
          <FadeInView>
            <span className="section-label">Expertise Map</span>
          </FadeInView>
          <TextReveal text="Technical constellation" className="section-title" delay={0.1} />
          <FadeInView delay={0.2}>
            <p className="section-subtitle" style={{ marginBottom: 48 }}>
              An interactive network of 25 interconnected skills. Hover nodes to explore the connections.
            </p>
          </FadeInView>
        </div>
        <motion.div
          className="viz-wrap"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={vizInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <ConstellationViz interactive showLabels />
        </motion.div>
        <style jsx global>{`
          .viz-wrap {
            width: 100%;
            max-width: 1100px;
            height: clamp(400px, 50vw, 640px);
            margin: 0 auto;
          }
        `}</style>
      </section>

      {/* ═══════════════ SELECTED WORK ═══════════════ */}
      <section className="section">
        <div className="container">
          <FadeInView>
            <span className="section-label">Selected Work</span>
          </FadeInView>
          <TextReveal text="Impact-driven case studies" className="section-title" delay={0.1} />
          <FadeInView delay={0.2}>
            <p className="section-subtitle" style={{ marginBottom: 48 }}>
              Real systems. Measurable outcomes. Problem → action → result.
            </p>
          </FadeInView>

          <div className="work-grid">
            {previews.map((p, i) => (
              <WorkCard key={p.title} p={p} i={i} />
            ))}
          </div>

          <FadeInView delay={0.3}>
            <div className="work-cta">
              <MagneticButton strength={0.3}>
                <Link href="/projects" className="btn btn--outline" data-cursor>
                  All Case Studies <FiArrowUpRight />
                </Link>
              </MagneticButton>
            </div>
          </FadeInView>
        </div>
        <style jsx global>{`
          .work-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
          .work-cta {
            text-align: center;
            margin-top: 48px;
          }
          @media (max-width: 768px) {
            .work-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </section>
    </>
  );
}
