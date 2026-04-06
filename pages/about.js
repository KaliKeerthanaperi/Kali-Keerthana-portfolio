import { motion } from 'framer-motion';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import { useInView } from 'react-intersection-observer';
import TextReveal, { FadeInView, StaggerContainer, staggerItem } from '../components/TextReveal';
import { HeroMarquee } from '../components/Marquee';

const ConstellationViz = dynamic(() => import('../components/ConstellationViz'), { ssr: false });

const timeline = [
  {
    period: 'Sep 2024 — Present',
    role: 'Technical Product Analyst',
    type: 'Full-time',
    org: 'Enterprise Automotive Platform',
    location: 'Dallas, TX',
    highlights: [
      'Lead UAT for enterprise ERP systems, ensuring compliance across operational workflows',
      'Own QA for tax engine integrations — validating calculations across 12+ jurisdictions',
      'Build Power BI dashboards tracking testing velocity, defect trends, and product KPIs',
      'Write SQL-driven validation scripts catching data anomalies before production',
      'Represent business interests in cross-functional Technology meetings',
    ],
    tools: ['SQL', 'Power BI', 'Jira', 'Vertex', 'Python'],
    color: '#c4b5fd',
  },
  {
    period: 'Feb 2024 — Aug 2024',
    role: 'Technical Product Analyst Intern',
    type: 'Internship',
    org: 'Enterprise Automotive Platform',
    location: 'Dallas, TX',
    highlights: [
      'Supported UAT by preparing test data, logging defects, and coordinating release readiness',
      'Built ad-hoc dashboards in Power BI, OneStream, and Tableau for sprint visibility',
      'Wrote SQL scripts for tax workflow validation in QA environments',
      'Gathered requirements and documented BRDs, FSDs, and user stories in Confluence',
    ],
    tools: ['SQL', 'Tableau', 'OneStream', 'Confluence'],
    color: '#fcd34d',
  },
  {
    period: 'Jan 2023 — May 2023',
    role: 'Business Analyst Consultant',
    type: 'Consulting',
    org: 'University Research Initiative',
    location: 'Illinois',
    highlights: [
      'Translated business requirements into user stories, BRDs, and functional specifications',
      'Coordinated UAT — preparing test cases, validating outputs, ensuring defect resolution',
      'Designed reporting solutions using SQL and Excel for process improvements',
    ],
    tools: ['SQL', 'Excel', 'UAT', 'BRD/FSD'],
    color: '#67e8f9',
  },
  {
    period: 'Aug 2019 — Nov 2021',
    role: 'Software Engineer',
    type: 'Full-time',
    org: 'Technology Consultancy',
    location: 'India',
    highlights: [
      'Developed software modules in Python and SQL, improving application scalability',
      'Performed data validation, debugging, and quality testing for reliability',
      'Collaborated with Agile teams on requirements gathering and technical documentation',
    ],
    tools: ['Python', 'SQL', 'Agile', 'Testing'],
    color: '#6ee7b7',
  },
];

const education = [
  { degree: 'M.S. Information Technology Management', school: 'Northern Illinois University', year: '2023', location: 'Illinois, USA', icon: '🎓' },
  { degree: 'B.Tech Electrical Engineering', school: 'Vignana Bharathi Institute of Technology', year: '2019', location: 'India', icon: '⚡' },
];

function TimelineCard({ item, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="tc"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Timeline spine */}
      <div className="tc__spine">
        <motion.div
          className="tc__dot"
          style={{ background: item.color, boxShadow: `0 0 16px ${item.color}40` }}
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 300, damping: 15 }}
        />
        {index < timeline.length - 1 && <div className="tc__line" />}
      </div>

      <div className="tc__content">
        <div className="tc__meta">
          <span className="tc__idx" style={{ color: item.color }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="tc__period">{item.period}</span>
          <span className="tc__type" style={{ color: item.color, borderColor: `${item.color}30` }}>
            {item.type}
          </span>
        </div>
        <h3 className="tc__role">{item.role}</h3>
        <span className="tc__org">{item.org} · {item.location}</span>

        <ul className="tc__list">
          {item.highlights.map(h => <li key={h}>{h}</li>)}
        </ul>

        <div className="tc__tools">
          {item.tools.map(t => (
            <span key={t} className="tc__tool" style={{ borderColor: `${item.color}30`, color: item.color }}>{t}</span>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .tc {
          display: flex;
          gap: 32px;
          margin-bottom: 0;
          padding-bottom: 48px;
          position: relative;
        }
        .tc__spine {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
          width: 20px;
          padding-top: 8px;
        }
        .tc__dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          flex-shrink: 0;
          z-index: 2;
        }
        .tc__line {
          width: 1px;
          flex: 1;
          background: linear-gradient(to bottom, var(--border-h), transparent);
          margin-top: 8px;
        }
        .tc__content {
          flex: 1;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          padding: 28px;
          transition: border-color 0.5s, box-shadow 0.5s, transform 0.5s;
        }
        .tc__content:hover {
          border-color: var(--border-h);
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.25);
        }
        .tc__meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }
        .tc__idx {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1rem;
          font-weight: 700;
          opacity: 0.3;
          letter-spacing: -0.04em;
        }
        .tc__period {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          color: var(--text-m);
          letter-spacing: 0.02em;
        }
        .tc__type {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          padding: 3px 12px;
          border-radius: 100px;
          border: 1px solid;
          letter-spacing: 0.04em;
          margin-left: auto;
        }
        .tc__role {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.12rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 4px;
        }
        .tc__org {
          font-size: 0.82rem;
          color: var(--text-s);
          display: block;
          margin-bottom: 16px;
        }
        .tc__list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 16px;
        }
        .tc__list li {
          font-size: 0.84rem;
          color: var(--text-s);
          line-height: 1.6;
          padding-left: 16px;
          position: relative;
        }
        .tc__list li::before {
          content: '›';
          position: absolute;
          left: 0;
          color: var(--text-m);
          font-weight: 600;
        }
        .tc__tools {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .tc__tool {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.56rem;
          padding: 3px 10px;
          border-radius: 100px;
          border: 1px solid;
          letter-spacing: 0.02em;
        }
        @media (max-width: 768px) {
          .tc__spine { display: none; }
          .tc { gap: 0; }
        }
      `}</style>
    </motion.div>
  );
}

export default function About() {
  const [eduRef, eduInView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const [vizRef, vizInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <Head>
        <title>About — Kali Keerthana Peri</title>
        <meta name="description" content="Career journey, skills, and education of Kali Keerthana Peri." />
      </Head>

      <main>
        {/* ── Header ── */}
        <section className="section" style={{ paddingTop: 160 }}>
          <div className="container">
            <FadeInView>
              <span className="section-label">About</span>
            </FadeInView>
            <TextReveal
              text="Bridging data, quality, and product decisions."
              className="section-title"
              tag="h1"
              delay={0.2}
            />
            <FadeInView delay={0.4}>
              <p className="section-subtitle" style={{ maxWidth: 640 }}>
                I&apos;m <strong>Kali Keerthana Peri</strong> — a product analyst
                who thinks in systems. My approach combines rigorous testing methodology
                with data storytelling, ensuring every release is validated, visible,
                and aligned with business outcomes.
              </p>
            </FadeInView>
          </div>
        </section>

        {/* ── Big Text Strip ── */}
        <div style={{ padding: '20px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg-s)' }}>
          <HeroMarquee items={['ANALYST', 'ENGINEER', 'STRATEGIST', 'STORYTELLER', 'ARCHITECT']} speed={55} />
        </div>

        {/* ── Timeline ── */}
        <section className="section" style={{ background: 'var(--bg-s)' }}>
          <div className="container">
            <FadeInView>
              <span className="section-label">Experience</span>
            </FadeInView>
            <TextReveal text="Career journey" className="section-title" delay={0.1} />
            <FadeInView delay={0.2}>
              <p className="section-subtitle" style={{ marginBottom: 56 }}>
                Each role built on the last — from engineering foundations to product-level quality ownership.
              </p>
            </FadeInView>
            {timeline.map((item, i) => (
              <TimelineCard key={item.role + item.period} item={item} index={i} />
            ))}
          </div>
        </section>

        {/* ── Education ── */}
        <section className="section" ref={eduRef}>
          <div className="container">
            <FadeInView>
              <span className="section-label">Education</span>
            </FadeInView>
            <TextReveal text="Academic foundation" className="section-title" delay={0.1} />
            <div className="edu-grid">
              {education.map((e, i) => (
                <motion.div
                  key={e.degree}
                  className="edu"
                  initial={{ opacity: 0, y: 40 }}
                  animate={eduInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                >
                  <div className="edu__top">
                    <span className="edu__icon">{e.icon}</span>
                    <span className="edu__year">{e.year}</span>
                  </div>
                  <h3 className="edu__degree">{e.degree}</h3>
                  <p className="edu__school">{e.school}</p>
                  <p className="edu__loc">{e.location}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Constellation ── */}
        <section className="section" ref={vizRef} style={{ background: 'var(--bg-s)' }}>
          <div className="container">
            <FadeInView>
              <span className="section-label">Expertise</span>
            </FadeInView>
            <TextReveal text="Technical constellation" className="section-title" delay={0.1} />
            <FadeInView delay={0.2}>
              <p className="section-subtitle" style={{ marginBottom: 48 }}>
                A systems-level view of interconnected skills. Hover the nodes to explore.
              </p>
            </FadeInView>
          </div>
          <motion.div
            className="viz-wrap"
            initial={{ opacity: 0, scale: 0.93 }}
            animate={vizInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <ConstellationViz interactive showLabels />
          </motion.div>
        </section>
      </main>

      <style jsx global>{`
        .edu-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 40px;
        }
        .edu {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          padding: 28px;
          transition: border-color 0.5s, box-shadow 0.5s, transform 0.5s;
        }
        .edu:hover {
          border-color: var(--border-h);
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.25);
        }
        .edu__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        .edu__icon { font-size: 1.5rem; }
        .edu__year {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          color: var(--accent);
          letter-spacing: 0.1em;
          padding: 3px 10px;
          border: 1px solid rgba(196,181,253,0.15);
          border-radius: 100px;
        }
        .edu__degree {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.08rem;
          font-weight: 700;
          margin-bottom: 6px;
          letter-spacing: -0.02em;
        }
        .edu__school {
          font-size: 0.86rem;
          color: var(--text-s);
        }
        .edu__loc {
          font-size: 0.78rem;
          color: var(--text-m);
          margin-top: 4px;
        }
        .viz-wrap {
          width: 100%;
          max-width: 1100px;
          height: clamp(400px, 50vw, 640px);
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .edu-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
