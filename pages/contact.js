import Head from 'next/head';
import { FiMail, FiMapPin, FiLinkedin, FiArrowUpRight } from 'react-icons/fi';
import TextReveal, { FadeInView } from '../components/TextReveal';

const contacts = [
  { icon: <FiMail />, label: 'Email', value: 'kakeerthanap@gmail.com', href: 'mailto:kakeerthanap@gmail.com', color: '#c4b5fd' },
  { icon: <FiLinkedin />, label: 'LinkedIn', value: 'kali-keerthana', href: 'https://linkedin.com/in/kali-keerthana', color: '#67e8f9' },
  { icon: <FiMapPin />, label: 'Location', value: 'Dallas, Texas', href: null, color: '#6ee7b7' },
];

export default function Contact() {

  return (
    <>
      <Head>
        <title>Contact — Kali Keerthana Peri</title>
        <meta name="description" content="Get in touch with Kali Keerthana — open to Product Analyst, Data Analyst, and QA roles." />
      </Head>

      <main>
        <section className="section" style={{ paddingTop: 160 }}>
          <div className="container">
            <FadeInView>
              <span className="section-label">Contact</span>
            </FadeInView>
            <TextReveal
              text="Let's build something remarkable."
              tag="h1"
              className="section-title"
              delay={0.2}
            />
            <FadeInView delay={0.4}>
              <p className="section-subtitle">
                Open to Product Analyst, Data Analyst, and QA roles — Dallas-based or remote.
                I value teams that care about quality and data-driven decisions.
              </p>
            </FadeInView>

            <div className="ct-grid">
              {/* ── Contact Cards ── */}
              <div className="ct-left">
                {contacts.map((c, i) => (
                  <FadeInView key={c.label} delay={0.3 + i * 0.1}>
                    <div className="ct-card">
                      <span className="ct-card__icon" style={{ color: c.color, background: `${c.color}10` }}>
                        {c.icon}
                      </span>
                      <div>
                        <span className="ct-card__label">{c.label}</span>
                        {c.href ? (
                          <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="ct-card__value" data-cursor>
                            {c.value} <FiArrowUpRight size={11} />
                          </a>
                        ) : (
                          <span className="ct-card__value">{c.value}</span>
                        )}
                      </div>
                    </div>
                  </FadeInView>
                ))}

                <FadeInView delay={0.7}>
                  <div className="ct-status">
                    <div className="ct-status__visual">
                      <span className="ct-status__ring" />
                      <span className="ct-status__dot" />
                    </div>
                    <div>
                      <span className="ct-status__title">Currently available</span>
                      <span className="ct-status__sub">Open to full-time & contract</span>
                    </div>
                  </div>
                </FadeInView>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        .ct-grid {
          display: flex;
          justify-content: center;
          margin-top: 48px;
        }
        .ct-left {
          display: flex;
          flex-direction: column;
          gap: 14px;
          max-width: 600px;
          width: 100%;
        }
        .ct-card {
          display: flex;
          gap: 14px;
          align-items: center;
          padding: 20px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          transition: border-color 0.4s, transform 0.4s;
        }
        .ct-card:hover {
          border-color: var(--border-h);
          transform: translateY(-3px);
        }
        .ct-card__icon {
          font-size: 1.1rem;
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--r-sm);
        }
        .ct-card__label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          color: var(--text-m);
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: block;
          margin-bottom: 2px;
        }
        .ct-card__value {
          font-size: 0.92rem;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }
        a.ct-card__value:hover { color: var(--accent); }
        .ct-status {
          display: flex;
          gap: 14px;
          align-items: center;
          padding: 20px;
          background: var(--bg-card);
          border: 1px solid rgba(110,231,183,0.12);
          border-radius: var(--r-md);
        }
        .ct-status__visual {
          position: relative;
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }
        .ct-status__ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1.5px solid rgba(110,231,183,0.2);
          animation: spin-slow 3s linear infinite;
          border-top-color: var(--emerald);
        }
        .ct-status__dot {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--emerald);
          box-shadow: 0 0 10px rgba(110,231,183,0.4);
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .ct-status__title {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--emerald);
          display: block;
        }
        .ct-status__sub {
          font-size: 0.72rem;
          color: var(--text-m);
        }
      `}</style>
    </>
  );
}
