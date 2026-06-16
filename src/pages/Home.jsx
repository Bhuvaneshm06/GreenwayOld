import { Link } from 'react-router-dom';
import './Home.css';

const stats = [
  { number: '500+', label: 'Projects Completed' },
  { number: '15+', label: 'States Covered' },
  { number: '10+', label: 'Years Experience' },
  { number: '98%', label: 'Client Satisfaction' },
];

const services = [
  {
    icon: '🏡',
    title: 'Green Roof Topping',
    desc: 'Eco-friendly roofing solutions using traditional techniques with natural materials that keep spaces cool.',
  },
  {
    icon: '🏠',
    title: 'Mud House Construction',
    desc: 'Build beautiful, sustainable mud houses blending ancient wisdom with modern structural standards.',
  },
  {
    icon: '🎋',
    title: 'Eco Architecture',
    desc: 'Design and construct eco-friendly spaces for resorts, farm houses, and luxury retreats.',
  },
];

const clients = [
  'Resorts & Hotels',
  'Eco Stays',
  'Farm Houses',
  'Parks & Gardens',
  'Luxury Rooms',
  'Architects & Builders',
];

export default function Home() {
  return (
    <div className="home" id="page-home">
      {/* ========== HERO ========== */}
      <section className="hero" id="hero-section">
        {/* Animated background orbs */}
        <div className="hero__orb hero__orb--1" aria-hidden="true"></div>
        <div className="hero__orb hero__orb--2" aria-hidden="true"></div>
        <div className="hero__orb hero__orb--3" aria-hidden="true"></div>

        <div className="container hero__content">
          <div className="hero__text">
            <span className="section__badge">
              🌿 PAN-India Eco Construction
            </span>
            <h1 className="hero__title">
              Traditional Roof &<br />
              <span className="hero__title-accent">Mud Architecture</span><br />
              Solutions
            </h1>
            <p className="hero__subtitle">
              Old Culture • Natural Living • Modern Finish — We bring centuries-old 
              construction wisdom to your resorts, hotels, farm houses and luxury spaces 
              across India.
            </p>
            <div className="hero__actions">
              <Link to="/services" className="btn btn--primary" id="hero-cta-services">
                Explore Services →
              </Link>
              <Link to="/contact" className="btn btn--outline" id="hero-cta-contact">
                Get Free Quote
              </Link>
            </div>
          </div>

          {/* Hero visual placeholder */}
          <div className="hero__visual">
            <div className="hero__card hero__card--main">
              <div className="hero__card-icon">🏡</div>
              <h3>Eco-Friendly</h3>
              <p>100% natural materials</p>
            </div>
            <div className="hero__card hero__card--float1">
              <div className="hero__card-icon">🌡️</div>
              <p>Naturally Cool</p>
            </div>
            <div className="hero__card hero__card--float2">
              <div className="hero__card-icon">💰</div>
              <p>Cost Effective</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="stats section--compact" id="stats-section">
        <div className="container">
          <div className="stats__grid">
            {stats.map((stat) => (
              <div className="stats__item" key={stat.label}>
                <span className="stats__number">{stat.number}</span>
                <span className="stats__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES PREVIEW ========== */}
      <section className="section home-services" id="services-preview">
        <div className="container">
          <div className="home-services__header">
            <span className="section__badge">🛠️ What We Do</span>
            <h2 className="section__title">Our Core Services</h2>
            <p className="section__subtitle">
              Blending traditional craftsmanship with modern aesthetics to create 
              sustainable, breathtaking spaces.
            </p>
            <div className="divider"></div>
          </div>

          <div className="home-services__grid">
            {services.map((s, i) => (
              <div className="glass-card home-services__card" key={i}>
                <span className="home-services__card-icon">{s.icon}</span>
                <h3 className="home-services__card-title">{s.title}</h3>
                <p className="home-services__card-desc">{s.desc}</p>
                <Link to="/services" className="home-services__card-link">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHO WE SERVE ========== */}
      <section className="section home-clients" id="clients-section">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section__badge">🤝 Who We Serve</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>Our Target Clients</h2>
            <p className="section__subtitle section__subtitle--center">
              We work with businesses and individuals who value sustainable, 
              traditional construction.
            </p>
            <div className="divider divider--center"></div>
          </div>
          <div className="home-clients__grid">
            {clients.map((c, i) => (
              <div className="home-clients__item glass-card" key={i}>
                <span className="home-clients__icon">✦</span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section className="section home-cta" id="cta-section">
        <div className="container">
          <div className="home-cta__card">
            <div className="home-cta__glow" aria-hidden="true"></div>
            <h2 className="home-cta__title">Ready to Build Something Beautiful?</h2>
            <p className="home-cta__text">
              Get a free consultation and quote for your eco-construction project.
              We serve all across India.
            </p>
            <div className="home-cta__actions">
              <Link to="/contact" className="btn btn--accent" id="home-cta-contact">
                📞 Contact Us Today
              </Link>
              <Link to="/projects" className="btn btn--outline" id="home-cta-projects">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
