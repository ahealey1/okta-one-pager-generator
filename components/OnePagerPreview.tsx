import type { OnePagerData } from '../lib/types'

interface Props {
  data: OnePagerData
}

export function OnePagerPreview({ data }: Props) {
  const heroColor = data.platform === 'auth0' ? '#1A31A9' : '#3F59E4'
  const accentColor = data.platform === 'auth0' ? '#1A31A9' : '#3F59E4'

  return (
    <>
      <style>{`
        #one-pager-output {
          width: 8.5in;
          height: 11in;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
          background: #F6F1E7;
          color: #191919;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        #one-pager-output * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        .op-header {
          background: #191919;
          padding: 14px 36px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-shrink: 0;
        }
        .op-badge {
          font-size: 10px;
          font-weight: 600;
          color: #B6C9FF;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border: 1px solid rgba(182,201,255,0.4);
          padding: 4px 10px;
          border-radius: 2px;
        }
        .op-hero {
          padding: 28px 36px 24px;
          flex-shrink: 0;
        }
        .op-eyebrow {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #B6C9FF;
          margin-bottom: 10px;
        }
        .op-h1 {
          font-size: 30px;
          font-weight: 700;
          line-height: 1.15;
          color: white;
          max-width: 6.5in;
          margin-bottom: 12px;
          letter-spacing: -0.02em;
        }
        .op-subtitle {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255,255,255,0.88);
          max-width: 6in;
        }
        .op-stats {
          background: #191919;
          display: flex;
          flex-shrink: 0;
        }
        .op-stat {
          flex: 1;
          padding: 14px 20px;
          text-align: center;
          border-right: 1px solid rgba(255,255,255,0.08);
        }
        .op-stat:last-child { border-right: none; }
        .op-stat-num {
          font-size: 26px;
          font-weight: 700;
          color: #B6C9FF;
          line-height: 1;
          letter-spacing: -0.02em;
        }
        .op-stat-label {
          font-size: 10px;
          color: #AFABA1;
          margin-top: 4px;
          line-height: 1.4;
        }
        .op-stat-source {
          font-size: 8px;
          color: rgba(175,171,161,0.6);
          margin-top: 2px;
        }
        .op-body {
          background: #F6F1E7;
          padding: 20px 36px 14px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 14px;
          overflow: hidden;
        }
        .op-section-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .op-caps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        .op-cap {
          background: white;
          padding: 14px;
          border-radius: 3px;
        }
        .op-cap-icon {
          font-size: 18px;
          margin-bottom: 6px;
          display: block;
        }
        .op-cap h3 {
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 4px;
          color: #191919;
          line-height: 1.3;
        }
        .op-cap p {
          font-size: 10.5px;
          line-height: 1.55;
          color: #6B665F;
        }
        .op-ucs {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .op-uc {
          background: #E8DCC7;
          padding: 11px 13px;
          border-radius: 3px;
        }
        .op-uc-label {
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #6B665F;
          margin-bottom: 3px;
        }
        .op-uc p {
          font-size: 10.5px;
          line-height: 1.5;
          color: #191919;
        }
        .op-why {
          padding: 14px 36px;
          flex-shrink: 0;
        }
        .op-why h2 {
          font-size: 11px;
          font-weight: 700;
          color: white;
          margin-bottom: 7px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .op-why-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 4px 24px;
          list-style: none;
        }
        .op-why-list li {
          font-size: 10.5px;
          line-height: 1.4;
          color: rgba(255,255,255,0.9);
          padding-left: 14px;
          position: relative;
        }
        .op-why-list li::before {
          content: "→";
          position: absolute;
          left: 0;
          color: #B6C9FF;
          font-weight: 600;
        }
        .op-footer {
          background: #191919;
          padding: 11px 36px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-shrink: 0;
        }
        .op-footer-cta {
          font-size: 12px;
          font-weight: 600;
          color: white;
        }
        .op-footer-cta a {
          color: #B6C9FF;
          text-decoration: none;
        }
        .op-footer-right { text-align: right; }
        .op-footer-url { font-size: 11px; color: #AFABA1; }
        .op-footer-legal {
          font-size: 8px;
          color: rgba(175,171,161,0.55);
          max-width: 4in;
          line-height: 1.4;
          margin-top: 2px;
        }
      `}</style>

      <div id="one-pager-output">
        {/* Header */}
        <header className="op-header">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/okta-wordmark-white.png" alt="Okta" style={{ height: 22 }} />
          <div className="op-badge">{data.productBadge}</div>
        </header>

        {/* Hero */}
        <section className="op-hero" style={{ background: heroColor }}>
          <div className="op-eyebrow">{data.eyebrow}</div>
          <h1 className="op-h1">{data.headline}</h1>
          <p className="op-subtitle">{data.heroSubtitle}</p>
        </section>

        {/* Stats bar */}
        <div className="op-stats">
          {data.stats.map((stat, i) => (
            <div key={i} className="op-stat">
              <div className="op-stat-num">{stat.number}</div>
              <div className="op-stat-label">{stat.label}</div>
              <div className="op-stat-source">{stat.source}</div>
            </div>
          ))}
        </div>

        {/* Body */}
        <main className="op-body">
          {/* Capabilities */}
          <div>
            <div className="op-section-label" style={{ color: accentColor }}>
              How {data.platform === 'auth0' ? 'Auth0' : 'Okta'} solves it
            </div>
            <div className="op-caps">
              {data.capabilities.map((cap, i) => (
                <div key={i} className="op-cap" style={{ borderTop: `3px solid ${accentColor}` }}>
                  <span className="op-cap-icon">{cap.icon}</span>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Use cases */}
          <div>
            <div className="op-section-label" style={{ color: accentColor }}>
              Where it works
            </div>
            <div className="op-ucs">
              {data.useCases.map((uc, i) => (
                <div key={i} className="op-uc">
                  <div className="op-uc-label">{uc.industry}</div>
                  <p>{uc.description}</p>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Why bar */}
        <div className="op-why" style={{ background: accentColor }}>
          <h2>Why {data.platform === 'auth0' ? 'Auth0' : 'Okta'}</h2>
          <ul className="op-why-list">
            {data.whyPoints.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <footer className="op-footer">
          <div className="op-footer-cta">
            {data.footerCta} · <a href="https://www.okta.com/contact">okta.com/contact</a>
          </div>
          <div className="op-footer-right">
            <div className="op-footer-url">okta.com</div>
            <div className="op-footer-legal">
              This document is for informational purposes only and does not constitute legal, compliance, or security advice.
              AI-related product capabilities are subject to Okta terms of service. For questions, contact ai-legal@okta.com.
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
