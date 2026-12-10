import Link from "next/link";
import Header from "./components/Header";

function WaveShape({ fill, opacity = 1 }: { fill: string; opacity?: number }) {
  return (
    <svg viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 110 C 60 70, 120 150, 180 110 C 240 70, 300 150, 360 110 C 420 70, 480 150, 540 110 C 570 90, 585 100, 600 110 L 600 220 L 0 220 Z"
        fill={fill}
        opacity={opacity}
      />
    </svg>
  );
}

function WaveLayer({
  className,
  fill,
  opacity,
}: {
  className: string;
  fill: string;
  opacity: number;
}) {
  return (
    <div className={`wave-layer ${className}`}>
      <WaveShape fill={fill} opacity={opacity} />
      <WaveShape fill={fill} opacity={opacity} />
    </div>
  );
}

const connectors = [
  {
    name: "GitHub",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.4c0-1 .3-1.6.7-2-2.6-.3-5.2-1.3-5.2-5.7 0-1.3.4-2.3 1.2-3.2-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 3 .1 3.3.8.9 1.2 2 1.2 3.2 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2V21" />
      </svg>
    ),
  },
  {
    name: "Gmail",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    name: "Google Drive",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6l7 12-3 5H5l-3-5 7-12z" />
        <path d="M9 3l7 12M12 20l3-5H5" />
      </svg>
    ),
  },
  {
    name: "Google Calendar",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    ),
  },
  {
    name: "Slack",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    name: "Notion",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    name: "Asana",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="6" r="2.6" />
        <circle cx="6" cy="16" r="2.6" />
        <circle cx="18" cy="16" r="2.6" />
      </svg>
    ),
  },
  {
    name: "Figma",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 2h4a3 3 0 0 1 0 6H9z" />
        <path d="M9 8h4a3 3 0 0 1 0 6H9z" />
        <path d="M9 14h2a3 3 0 1 1 -3 3v-3z" />
        <path d="M9 2v12" />
      </svg>
    ),
  },
  {
    name: "HubSpot",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v4M12 17v4M21 12h-4M7 12H3M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8M18.4 18.4l-2.8-2.8M8.4 8.4L5.6 5.6" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="site-wrapper">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="tag-pill">
                <span className="hero-badge-dot" />
                <span>TECHNOLOGY COMPANY</span>
              </div>
              <h1 className="hero-title">Building What Comes Next.</h1>
              <p className="hero-subline">
                We create innovative software products that help businesses
                work smarter, connect better, and move forward — starting
                with Davora, our AI assistant.
              </p>
              <div className="hero-cta-wrapper">
                <a href="#products" className="white-pill-btn">
                  Explore Our Products
                </a>
                <a href="#about" className="ghost-pill-btn">
                  About NOZIBI
                </a>
              </div>
              <div className="hero-stats-row">
                <div>
                  <span className="hero-stat-num">1+</span>
                  <span className="hero-stat-label">Products</span>
                </div>
                <div>
                  <span className="hero-stat-num">Businesses</span>
                  <span className="hero-stat-label">Worldwide</span>
                </div>
                <div>
                  <span className="hero-stat-num">Innovation</span>
                  <span className="hero-stat-label">Always</span>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual-sheen" />
              <div className="wave-stack">
                <WaveLayer className="wave-back" fill="#2a4a8c" opacity={0.55} />
                <WaveLayer className="wave-mid" fill="#15316b" opacity={0.8} />
                <WaveLayer className="wave-front" fill="#0b1e45" opacity={1} />
              </div>
              <div className="hero-visual-badge">
                <img src="/nozibi-mark.png" alt="Nozibi" />
              </div>
              <span className="hero-visual-caption">NOZIBI®</span>
            </div>
          </div>
        </section>

        {/* Products / Davora Section */}
        <section id="products" className="section davora-section">
          <div className="container">
            <div className="davora-header">
              <span className="section-label">PRODUCTS</span>
              <h2 className="huge-heading" style={{ marginBottom: 8 }}>
                Software for Modern Businesses.
              </h2>
            </div>

            <div className="showcase-wrap">
              <div className="showcase-fan">
                <div className="showcase-phone showcase-phone-left">
                  <img src="/davora-screens/splash.png" alt="Davora AI assistant home screen" />
                </div>
                <div className="showcase-phone showcase-phone-center">
                  <img src="/davora-screens/image-understanding.jpg" alt="Davora analyzing an uploaded image" />
                </div>
                <div className="showcase-phone showcase-phone-right">
                  <img src="/davora-screens/quick-summary.jpg" alt="Davora summarizing a document" />
                </div>
              </div>
            </div>

            <div className="davora-header">
              <div className="davora-title-row">
                <h2 className="davora-name">DAVORA</h2>
                <span className="flagship-tag">FLAGSHIP PRODUCT</span>
              </div>
              <p className="by-nozibi">By NOZIBI</p>
              <p className="davora-mission">
                Your AI assistant for work, research, images, documents, and
                everyday tasks — built for sub-second replies, naturally warm
                conversation, and reliable access on any device, anywhere.
              </p>
              <div className="davora-cta-row">
                <a
                  href="https://davora.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark-pill-btn"
                >
                  Launch Davora &rarr;
                </a>
                <a href="#pricing" className="outline-pill-btn">
                  See pricing
                </a>
              </div>
            </div>

            <div className="features-grid">
              <article className="card feature-card">
                <div className="card-top">
                  <span className="card-cat-line">01 &nbsp;/&nbsp; PERFORMANCE</span>
                </div>
                <h3 className="card-title">High Speed</h3>
                <p className="card-desc">
                  Engineered for sub-second response latency and real-time
                  execution — so the conversation never waits on the model.
                </p>
              </article>

              <article className="card feature-card">
                <div className="card-top">
                  <span className="card-cat-line">02 &nbsp;/&nbsp; EXPERIENCE</span>
                </div>
                <h3 className="card-title">Real Personality</h3>
                <p className="card-desc">
                  Adaptive context, genuine warmth, and engaging tone built
                  into every interaction — it talks like someone you'd
                  actually want to chat with.
                </p>
              </article>

              <article className="card feature-card">
                <div className="card-top">
                  <span className="card-cat-line">03 &nbsp;/&nbsp; DISTRIBUTION</span>
                </div>
                <h3 className="card-title">Universal Access</h3>
                <p className="card-desc">
                  Accessible design optimized for low-bandwidth networks and
                  every kind of device — quality AI, not locked behind
                  high-end hardware.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Connectors Section */}
        <section id="connectors" className="section connectors-section">
          <div className="container">
            <div className="connectors-head-row">
              <div>
                <span className="section-label">INTEGRATIONS</span>
                <h2 className="huge-heading">Connect Your Everyday Tools</h2>
                <p className="section-sub">
                  Link your favorite apps to Davora and get more done in one
                  place.
                </p>
              </div>
              <span className="coming-soon-badge">
                <span className="coming-soon-dot" />
                COMING SOON
              </span>
            </div>

            <div className="connectors-grid">
              {connectors.map((c) => (
                <div className="connector-card" key={c.name}>
                  <span className="connector-soon-chip">Soon</span>
                  <span className="connector-icon">{c.icon}</span>
                  <p className="connector-name">{c.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology / Pillars Section */}
        <section className="section pillars-section">
          <div className="container">
            <div className="about-header">
              <span className="section-label">TECHNOLOGY</span>
              <h2 className="huge-heading">
                Built on speed, personality, and access.
              </h2>
            </div>
            <div className="pillars-grid">
              <article className="card pillar-card">
                <span className="pillar-label">PILLAR I</span>
                <h3 className="pillar-title">SPEED</h3>
                <p className="pillar-desc">
                  Sub-second responsiveness and optimized AI execution
                  pipelines. Speed is a feature, not an afterthought.
                </p>
              </article>

              <article className="card pillar-card">
                <span className="pillar-label">PILLAR II</span>
                <h3 className="pillar-title">PERSONALITY</h3>
                <p className="pillar-desc">
                  Distinctive, warm, and natural interactions that feel truly
                  engaging — AI with character, not just correctness.
                </p>
              </article>

              <article className="card pillar-card">
                <span className="pillar-label">PILLAR III</span>
                <h3 className="pillar-title">ACCESS</h3>
                <p className="pillar-desc">
                  Democratizing intelligence from Nigeria for users across the
                  globe — built for emerging markets first.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="section pricing-section">
          <div className="container">
            <div className="pricing-header">
              <span className="section-label">PRICING</span>
              <h2 className="huge-heading">Simple, transparent pricing</h2>
            </div>

            <div className="pricing-grid">
              <article className="card pricing-card">
                <span className="pricing-tier-name">STARTER</span>
                <div className="pricing-amount-row">
                  <span className="pricing-price">$0</span>
                  <span className="pricing-period">/ free forever</span>
                </div>
                <p className="pricing-desc">
                  Ideal for individuals exploring conversational AI
                  capabilities.
                </p>
                <ul className="pricing-features">
                  <li>Standard response speed</li>
                  <li>Adaptive personality engine</li>
                  <li>Community access &amp; support</li>
                </ul>
              </article>

              <article className="card pricing-card pricing-card-featured">
                <span className="pricing-tier-name">PRO</span>
                <div className="pricing-amount-row">
                  <span className="pricing-price">$19</span>
                  <span className="pricing-period">/ month</span>
                </div>
                <p className="pricing-desc">
                  For power users and builders needing priority execution.
                </p>
                <ul className="pricing-features">
                  <li>Ultra-fast priority inference</li>
                  <li>Custom personality fine-tuning</li>
                  <li>Expanded context window</li>
                </ul>
              </article>

              <article className="card pricing-card">
                <span className="pricing-tier-name">ENTERPRISE</span>
                <div className="pricing-amount-row">
                  <span className="pricing-price">Custom</span>
                </div>
                <p className="pricing-desc">
                  Tailored infrastructure &amp; dedicated intelligence
                  pipelines.
                </p>
                <ul className="pricing-features">
                  <li>Dedicated API endpoints &amp; SLA</li>
                  <li>Bespoke AI system integration</li>
                  <li>24/7 priority developer support</li>
                </ul>
              </article>
            </div>

            <div className="pricing-cta-row">
              <a
                href="https://davora.xyz/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="dark-pill-btn"
              >
                See full pricing &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* About / Leadership Section */}
        <section id="about" className="section about-section">
          <div className="container">
            <div className="about-header">
              <span className="section-label">WHO WE ARE</span>
              <h2 className="huge-heading">Leadership at Nozibi</h2>
            </div>

            <p className="our-story">
              Nozibi was founded by two self-taught brothers, David and Joshua
              Caleb, in Nigeria. With no outside funding and no large team,
              they built the company from scratch around a simple belief:
              world-class AI products can be built from anywhere, for
              everyone. Today they lead product, design, and engineering for
              Davora and the next generation of Nozibi AI tools.
            </p>

            <div className="founders-grid">
              <article className="card founder-card">
                <div className="founder-top-row">
                  <img
                    src="/david-caleb.jpg"
                    alt="David Caleb"
                    className="founder-avatar founder-photo"
                  />
                  <span className="founder-role-pill">
                    CHIEF EXECUTIVE OFFICER
                  </span>
                </div>
                <h3 className="founder-name">David Caleb</h3>
                <p className="founder-subrole">CO-FOUNDER &amp; CEO</p>
                <p className="founder-bio">
                  Self-taught graphic and web designer leading product
                  vision, brand identity, and business strategy for Davora
                  and future Nozibi AI tools. Previously built brand assets
                  and client websites at FixHub Technology.
                </p>
                <div className="founder-footer-line" />
                <div className="founder-tags">
                  <span className="meta-tag">Self-Taught Creator</span>
                  <Link href="/bio/david" className="read-bio-link">
                    Read full bio &rarr;
                  </Link>
                </div>
              </article>

              <article className="card founder-card">
                <div className="founder-top-row">
                  <img
                    src="/joshua-caleb.jpg"
                    alt="Joshua Caleb"
                    className="founder-avatar founder-photo"
                  />
                  <span className="founder-role-pill">
                    CHIEF TECHNOLOGY OFFICER
                  </span>
                </div>
                <h3 className="founder-name">Joshua Caleb</h3>
                <p className="founder-subrole">CO-FOUNDER &amp; CTO</p>
                <p className="founder-bio">
                  Self-taught engineer architecting core AI integration,
                  systems performance, and infrastructure at Nozibi.
                  Passionate about efficient algorithms, clean code, and
                  zero-compromise speed.
                </p>
                <div className="founder-footer-line" />
                <div className="founder-tags">
                  <span className="meta-tag">Self-Taught Engineer</span>
                  <Link href="/bio/joshua" className="read-bio-link">
                    Read full bio &rarr;
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section id="vision" className="section vision-section">
          <div className="container">
            <span className="section-label">OUR VISION</span>
            <p className="vision-quote">
              "World-class AI products can be built from anywhere — for
              everyone. We're building the next generation of Nozibi tools
              from Nigeria, for the world."
            </p>
            <span className="vision-attribution">— NOZIBI</span>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="contact-card">
              <span className="contact-eyebrow">GET IN TOUCH</span>
              <h2 className="contact-heading">Let's build what's next.</h2>
              <p className="contact-sub">
                Questions, partnerships, or just want to talk AI? Reach out —
                we read every message ourselves.
              </p>
              <div className="contact-actions">
                <a
                  href="mailto:nozibiofficial@gmail.com"
                  className="contact-white-btn"
                >
                  Email Us
                </a>
                <a
                  href="https://davora.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-ghost-btn"
                >
                  Try Davora &rarr;
                </a>
              </div>
              <div className="contact-icon-row">
                <a
                  className="contact-icon-link"
                  href="https://github.com/davidcalebvl-del"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  {connectors[0].icon}
                </a>
                <a
                  className="contact-icon-link"
                  href="https://www.linkedin.com/in/david-caleb"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M7 10v7M7 7v.01M11 17v-4.5a2.5 2.5 0 0 1 5 0V17M11 12.5V17" />
                  </svg>
                </a>
                <a
                  className="contact-icon-link"
                  href="mailto:nozibiofficial@gmail.com"
                  aria-label="Email"
                >
                  {connectors[1].icon}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <span className="brand-logo footer-logo">
                <img
                  src="/nozibi-mark.png"
                  alt="Nozibi"
                  className="footer-logo-img"
                />
                <span className="brand-text" style={{ color: "#fff" }}>
                  NOZIBI
                </span>
              </span>
              <p className="footer-tagline">
                Building AI with speed, personality, and access — from
                Nigeria, for the world.
              </p>
              <span className="footer-subtext">Built in Nigeria</span>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">COMPANY</h4>
              <ul className="footer-links">
                <li><a href="#about">About Us</a></li>
                <li><a href="#vision">Our Vision</a></li>
                <li><a href="/careers">Careers</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">PRODUCTS</h4>
              <ul className="footer-links">
                <li>
                  <a
                    href="https://davora.xyz"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Davora
                  </a>
                </li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#connectors">Connectors</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">RESOURCES</h4>
              <ul className="footer-links">
                <li><a href="#vision">Our Approach</a></li>
                <li><a href="/blog">Blog</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">CONNECT</h4>
              <ul className="footer-links">
                <li>
                  <a
                    href="https://www.linkedin.com/in/david-caleb"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/davidcalebvl-del"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
                <li><a href="mailto:nozibiofficial@gmail.com">Email</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-right">
              &copy; 2026 NOZIBI. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
