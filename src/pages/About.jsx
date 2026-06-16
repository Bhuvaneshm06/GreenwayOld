import './About.css';

const timeline = [
  { year: 'Foundation', title: 'Roots in Tradition', desc: 'Started with a passion for preserving India\'s traditional construction heritage and eco-friendly building methods.' },
  { year: 'Growth', title: 'PAN-India Expansion', desc: 'Expanded operations across Tamil Nadu, Karnataka, and multiple states with dedicated execution teams.' },
  { year: 'Today', title: 'Digital + Traditional', desc: 'Combining digital marketing power with ground-level construction expertise to build India\'s leading eco-brand.' },
  { year: 'Vision', title: 'Franchise & Premium', desc: 'Building towards a franchise model with premium eco-construction projects across the nation.' },
];

const values = [
  { icon: '🌿', title: 'Sustainability', desc: 'Every material we use is natural, renewable, and environmentally responsible.' },
  { icon: '🏛️', title: 'Tradition', desc: 'We preserve India\'s ancient architectural wisdom in every project we undertake.' },
  { icon: '⚡', title: 'Innovation', desc: 'Modern engineering meets traditional techniques for structures that last.' },
  { icon: '🤝', title: 'Trust', desc: 'Transparent pricing, clear timelines, and honest communication always.' },
];

const team = [
  { role: 'Project Head', desc: 'Strategy, partner coordination, pricing decisions, and final quality approval.', icon: '👷' },
  { role: 'Digital Marketing', desc: 'Social media content, paid ads, lead generation, and analytics tracking.', icon: '📱' },
  { role: 'Content & Media', desc: 'Reels, site visit videos, before/after content, testimonials, and creatives.', icon: '🎬' },
  { role: 'Sales Executive', desc: 'Enquiry handling, requirement analysis, follow-ups, and site booking.', icon: '📞' },
];

export default function About() {
  return (
    <div className="about" id="page-about">
      {/* Page Hero */}
      <section className="page-hero" id="about-hero">
        <div className="page-hero__bg" aria-hidden="true"></div>
        <div className="container page-hero__content">
          <span className="section__badge">🌿 Our Story</span>
          <h1 className="page-hero__title">About GreenWay</h1>
          <p className="page-hero__subtitle">
            We are not just builders — we are custodians of India's traditional 
            construction heritage, bringing old-world charm to modern spaces.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section about-mission" id="about-mission">
        <div className="container about-mission__grid">
          <div className="about-mission__text">
            <span className="section__badge">🎯 Our Mission</span>
            <h2 className="section__title">Building India's Eco-Future</h2>
            <div className="divider"></div>
            <p className="about-mission__desc">
              GreenWay Traditional Roof & Mud Architecture Solutions was born from a 
              simple belief — India's ancient construction methods are not just 
              beautiful, they are brilliantly engineered for our climate.
            </p>
            <p className="about-mission__desc">
              Our skilled execution team brings years of hands-on experience with 
              raw materials, labour management, and on-site delivery. Combined with 
              our digital marketing and sales backbone, we offer a complete solution 
              from enquiry to finished project.
            </p>
            <p className="about-mission__desc" style={{ color: 'var(--color-accent-light)', fontWeight: 500 }}>
              "Execution team builds houses, we build their business."
            </p>
          </div>
          <div className="about-mission__visual">
            <div className="about-mission__card glass-card">
              <span style={{ fontSize: '3rem' }}>🏡</span>
              <h3>Green Roof</h3>
              <p>Natural materials, natural cooling</p>
            </div>
            <div className="about-mission__card glass-card">
              <span style={{ fontSize: '3rem' }}>🧱</span>
              <h3>Mud Architecture</h3>
              <p>Age-old techniques, modern strength</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section about-values" id="about-values">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <span className="section__badge">💎 Our Values</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>What Drives Us</h2>
            <div className="divider divider--center"></div>
          </div>
          <div className="about-values__grid">
            {values.map((v, i) => (
              <div className="glass-card about-values__card" key={i}>
                <span className="about-values__icon">{v.icon}</span>
                <h3 className="about-values__title">{v.title}</h3>
                <p className="about-values__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section about-timeline" id="about-timeline">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <span className="section__badge">📈 Our Journey</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>Growth Roadmap</h2>
            <div className="divider divider--center"></div>
          </div>
          <div className="about-timeline__track">
            {timeline.map((item, i) => (
              <div className="about-timeline__item" key={i}>
                <div className="about-timeline__marker">
                  <span className="about-timeline__dot"></span>
                </div>
                <div className="glass-card about-timeline__card">
                  <span className="about-timeline__year">{item.year}</span>
                  <h3 className="about-timeline__title">{item.title}</h3>
                  <p className="about-timeline__desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section about-team" id="about-team">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <span className="section__badge">👥 Our Team</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>Team Structure</h2>
            <p className="section__subtitle section__subtitle--center">
              A dedicated team covering every aspect — from strategy to execution.
            </p>
            <div className="divider divider--center"></div>
          </div>
          <div className="about-team__grid">
            {team.map((t, i) => (
              <div className="glass-card about-team__card" key={i}>
                <span className="about-team__icon">{t.icon}</span>
                <h3 className="about-team__role">{t.role}</h3>
                <p className="about-team__desc">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
