import { motion } from 'framer-motion';
import Head from 'next/head';
import { useInView } from 'react-intersection-observer';
import { FiShield, FiBarChart2, FiDatabase, FiGitPullRequest } from 'react-icons/fi';
import TextReveal, { FadeInView } from '../components/TextReveal';

const caseStudies = [
  {
    id: 'tax-engine', icon: <FiShield />,
    tag: 'Enterprise ERP · Quality',
    title: 'Multi-Jurisdiction Tax Engine Validation',
    color: '#c4b5fd',
    problem: 'Tax calculations across 12+ jurisdictions were prone to configuration drift during ERP updates, risking compliance violations.',
    actions: [
      'Designed structured UAT framework with 200+ test scenarios covering calculation paths and edge cases',
      'Built SQL validation scripts cross-referencing expected vs. actual tax outputs across environments',
      'Created automated defect classification system in Jira linking failures to root causes',
      'Established pre-release gate reviews — no deployment without validated tax parity',
    ],
    results: [
      { metric: '99.8%', label: 'Tax accuracy' },
      { metric: '12+', label: 'Jurisdictions' },
      { metric: '40%', label: 'Faster UAT' },
      { metric: '0', label: 'Compliance incidents' },
    ],
    tools: ['SQL', 'Vertex Tax Engine', 'Jira', 'Business Central', 'Power BI'],
    flow: ['Map', 'Script', 'Execute', 'Gate'],
  },
  {
    id: 'dashboards', icon: <FiBarChart2 />,
    tag: 'BI & Analytics',
    title: 'Executive Quality Dashboard Suite',
    color: '#67e8f9',
    problem: 'Leadership lacked real-time visibility into testing health and product readiness — decisions made on stale spreadsheets.',
    actions: [
      'Interviewed 5 stakeholder groups to map decision-critical metrics and reporting cadences',
      'Architected Power BI data model connecting Jira, SQL databases, and manual sources',
      'Built 30+ interactive dashboards with drill-down from executive KPIs to test case results',
      'Implemented DAX measures for defect aging, resolution velocity, and sprint health',
    ],
    results: [
      { metric: '30+', label: 'Dashboards' },
      { metric: '5', label: 'Teams served' },
      { metric: '60%', label: 'Faster decisions' },
      { metric: '0', label: 'Manual reports' },
    ],
    tools: ['Power BI', 'DAX', 'SQL', 'Tableau', 'OneStream'],
    flow: ['Discover', 'Model', 'Build', 'Iterate'],
  },
  {
    id: 'data-quality', icon: <FiDatabase />,
    tag: 'Data Pipeline',
    title: 'Production Data Quality Framework',
    color: '#6ee7b7',
    problem: 'Post-deployment defects traced back to data inconsistencies caught too late — after impacting live transactions.',
    actions: [
      'Mapped 50+ critical data paths from ingestion to reporting to identify vulnerability points',
      'Wrote 500+ SQL validation queries with automated anomaly detection logic',
      'Built pre-release data health checks integrated into the deployment pipeline',
      'Created alerting dashboards flagging data drift before production',
    ],
    results: [
      { metric: '70%', label: 'Fewer defects' },
      { metric: '500+', label: 'Queries built' },
      { metric: '<2hr', label: 'Detection time' },
      { metric: '3x', label: 'Faster root cause' },
    ],
    tools: ['SQL', 'Python', 'Oracle', 'PostgreSQL', 'Power BI'],
    flow: ['Audit', 'Validate', 'Monitor', 'Prevent'],
  },
  {
    id: 'process', icon: <FiGitPullRequest />,
    tag: 'Process Optimization',
    title: 'Release Readiness & Process Overhaul',
    color: '#fcd34d',
    problem: 'Release cycles were slow and unpredictable — handoffs ad-hoc, documentation scattered, field teams blindsided.',
    actions: [
      'Designed release readiness checklist adopted across Technology, Operations, and Sales',
      'Created Confluence knowledge base standardizing test documentation and process flows',
      'Established bi-weekly sync cadence between UAT, development, and field operations',
      'Built training content bridging technical changes to operational impact',
    ],
    results: [
      { metric: '50%', label: 'Fewer delays' },
      { metric: '3', label: 'Silos bridged' },
      { metric: '100%', label: 'Doc coverage' },
      { metric: '↑', label: 'Team confidence' },
    ],
    tools: ['Confluence', 'Jira', 'Excel', 'Agile/Scrum'],
    flow: ['Assess', 'Design', 'Align', 'Scale'],
  },
];

function CaseCard({ study, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <motion.article
      ref={ref}
      className="cs"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <div className="cs__head">
        <div className="cs__head-left">
          <span className="cs__icon" style={{ color: study.color, background: `${study.color}10` }}>
            {study.icon}
          </span>
          <div>
            <span className="cs__tag" style={{ color: study.color }}>{study.tag}</span>
            <h3 className="cs__title">{study.title}</h3>
          </div>
        </div>
        <span className="cs__num" style={{ color: study.color }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Flow */}
      <div className="cs__flow">
        {study.flow.map((f, i) => (
          <div key={f} className="cs__flow-step">
            <span className="cs__flow-idx" style={{ color: study.color }}>{String(i + 1).padStart(2, '0')}</span>
            <span className="cs__flow-label">{f}</span>
            {i < study.flow.length - 1 && <span className="cs__flow-arrow">→</span>}
          </div>
        ))}
      </div>

      {/* Problem / Action */}
      <div className="cs__par">
        <div className="cs__block">
          <span className="cs__block-label" style={{ background: 'rgba(253,164,175,0.08)', color: '#fda4af' }}>
            Problem
          </span>
          <p className="cs__block-text">{study.problem}</p>
        </div>
        <div className="cs__block">
          <span className="cs__block-label" style={{ background: 'rgba(103,232,249,0.08)', color: '#67e8f9' }}>
            Action
          </span>
          <ul className="cs__block-list">
            {study.actions.map(a => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </div>

      {/* Results */}
      <div className="cs__results">
        <span className="cs__block-label" style={{ background: 'rgba(110,231,183,0.08)', color: '#6ee7b7' }}>
          Impact
        </span>
        <div className="cs__results-grid">
          {study.results.map(r => (
            <div key={r.label} className="cs__result">
              <span className="cs__result-val" style={{ color: study.color }}>{r.metric}</span>
              <span className="cs__result-lbl">{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="cs__tools">
        {study.tools.map(t => (
          <span key={t} className="cs__tool" style={{ borderColor: `${study.color}30`, color: study.color }}>{t}</span>
        ))}
      </div>

      <div className="cs__glow" style={{ background: study.color }} />

      <style jsx global>{`
        .cs {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          padding: 36px;
          margin-bottom: 28px;
          position: relative;
          overflow: hidden;
          transition: border-color 0.5s, box-shadow 0.5s;
        }
        .cs:hover {
          border-color: var(--border-h);
          box-shadow: 0 20px 60px rgba(0,0,0,0.25);
        }
        .cs__head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }
        .cs__head-left { display: flex; gap: 14px; align-items: flex-start; }
        .cs__icon {
          font-size: 1.2rem;
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--r-sm);
          margin-top: 2px;
        }
        .cs__tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: block;
          margin-bottom: 5px;
        }
        .cs__title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .cs__num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1.6rem;
          font-weight: 700;
          opacity: 0.1;
          letter-spacing: -0.04em;
          flex-shrink: 0;
        }
        .cs__flow {
          display: flex;
          gap: 12px;
          padding: 16px 0;
          margin-bottom: 24px;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .cs__flow-step {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
        }
        .cs__flow-idx {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.52rem;
          margin-bottom: 3px;
          opacity: 0.5;
        }
        .cs__flow-label { font-size: 0.82rem; font-weight: 600; }
        .cs__flow-arrow {
          position: absolute;
          right: -10px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-m);
          font-size: 0.65rem;
        }
        .cs__par {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 24px;
          margin-bottom: 24px;
        }
        .cs__block-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.56rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: inline-block;
          padding: 3px 10px;
          border-radius: 6px;
          margin-bottom: 12px;
        }
        .cs__block-text { font-size: 0.86rem; color: var(--text-s); line-height: 1.7; }
        .cs__block-list { list-style: none; display: flex; flex-direction: column; gap: 6px; }
        .cs__block-list li {
          font-size: 0.84rem; color: var(--text-s); line-height: 1.6;
          padding-left: 16px; position: relative;
        }
        .cs__block-list li::before {
          content: '▸'; position: absolute; left: 0; color: var(--text-m);
        }
        .cs__results { margin-bottom: 20px; }
        .cs__results-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        .cs__result {
          text-align: center;
          padding: 16px 12px;
          background: var(--bg-s);
          border-radius: var(--r-md);
          border: 1px solid var(--border);
        }
        .cs__result-val {
          display: block;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 3px;
          letter-spacing: -0.03em;
        }
        .cs__result-lbl {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          color: var(--text-m);
          letter-spacing: 0.02em;
        }
        .cs__tools {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding-top: 16px;
          border-top: 1px solid var(--border);
        }
        .cs__tool {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.56rem;
          padding: 4px 12px;
          border-radius: 100px;
          border: 1px solid;
          letter-spacing: 0.02em;
        }
        .cs__glow {
          position: absolute;
          bottom: 0;
          left: 10%;
          right: 10%;
          height: 2px;
          opacity: 0;
          filter: blur(10px);
          transition: opacity 0.5s;
        }
        .cs:hover .cs__glow { opacity: 0.4; }
        @media (max-width: 768px) {
          .cs { padding: 24px; }
          .cs__par { grid-template-columns: 1fr; }
          .cs__results-grid { grid-template-columns: repeat(2, 1fr); }
          .cs__flow { flex-direction: column; gap: 10px; }
          .cs__flow-step { flex-direction: row; gap: 8px; }
          .cs__flow-arrow { display: none; }
          .cs__num { display: none; }
        }
      `}</style>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <>
      <Head>
        <title>Work — Kali Keerthana Peri</title>
        <meta name="description" content="Impact-driven case studies in enterprise validation, BI dashboards, data quality, and process optimization." />
      </Head>

      <main>
        <section className="section" style={{ paddingTop: 160 }}>
          <div className="container">
            <FadeInView>
              <span className="section-label">Case Studies</span>
            </FadeInView>
            <TextReveal
              text="Problem → Action → Result"
              tag="h1"
              className="section-title"
              delay={0.2}
            />
            <FadeInView delay={0.4}>
              <p className="section-subtitle">
                Each project is an impact-driven narrative — showing decisions, systems thinking,
                and measurable outcomes.
              </p>
            </FadeInView>
          </div>
        </section>

        <section className="section" style={{ background: 'var(--bg-s)', paddingTop: 40 }}>
          <div className="container">
            {caseStudies.map((study, i) => (
              <CaseCard key={study.id} study={study} index={i} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
