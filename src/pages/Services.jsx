import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    icon: '🏡',
    title: 'Green Roof Topping',
    desc: 'Transform your rooftop into a green, living ecosystem. Our green roof solutions provide natural insulation, reduce heat, and create stunning visual appeal using traditional techniques.',
    features: ['Natural thermal insulation', 'Reduced energy costs', 'Eco-friendly materials', 'Low maintenance design'],
  },
  {
    icon: '🏠',
    title: 'Mud House Construction',
    desc: 'Build homes the way nature intended. Our mud house construction uses time-tested methods with locally sourced earth materials, creating spaces that breathe, stay cool, and stand strong.',
    features: ['Climate-responsive design', 'Locally sourced materials', 'Natural ventilation', 'Earthquake resistant'],
  },
  {
    icon: '🎋',
    title: 'Eco Architecture',
    desc: 'Full-service eco-architectural solutions for resorts, hotels, and luxury retreats. We design and construct spaces that harmonize with nature while meeting modern comfort standards.',
    features: ['Custom eco designs', 'Resort-grade finishing', 'Sustainable materials', 'PAN-India execution'],
  },
  {
    icon: '🪵',
    title: 'Traditional Finishing',
    desc: 'Add authentic old-culture finishing touches to any space. From traditional wall textures to heritage-style roofing details, we bring cultural richness to modern construction.',
    features: ['Heritage aesthetics', 'Hand-crafted details', 'Cultural authenticity', 'Premium quality'],
  },
];

const process = [
  { step: '01', title: 'Enquiry', desc: 'Share your requirements — location, area (sq.ft), style preference and budget.', icon: '📋' },
  { step: '02', title: 'Site Visit', desc: 'Our execution team visits your site to assess conditions and take measurements.', icon: '📍' },
  { step: '03', title: 'Estimate', desc: 'Receive a detailed cost estimate based on ₹/sq.ft pricing — transparent, no hidden charges.', icon: '💰' },
  { step: '04', title: 'Execution', desc: 'Our skilled team brings materials, labour, and expertise directly to your site.', icon: '🏗️' },
  { step: '05', title: 'Delivery', desc: 'Quality-checked final delivery with complete project handover and satisfaction guarantee.', icon: '✅' },
];

const benefits = [
  { icon: '🌡️', title: 'Natural Cooling', desc: 'Reduces indoor temperature by 5-8°C naturally' },
  { icon: '💸', title: 'Cost Effective', desc: 'Save 30-40% compared to conventional methods' },
  { icon: '🌍', title: 'Zero Carbon', desc: 'Minimal carbon footprint in construction' },
  { icon: '🔧', title: 'Low Maintenance', desc: 'Built to last with minimal upkeep needed' },
  { icon: '🎨', title: 'Unique Aesthetics', desc: 'One-of-a-kind traditional beauty' },
  { icon: '📐', title: 'Custom Design', desc: 'Tailored to your vision and space' },
];

export default function Services() {
  return (
    <div className="services-page" id="page-services">
      {/* Page Hero */}
      <section className="page-hero" id="services-hero">
        <div className="page-hero__bg" aria-hidden="true"></div>
        <div className="container page-hero__content">
          <span className="section__badge">🛠️ Our Expertise</span>
          <h1 className="page-hero__title">Our Services</h1>
          <p className="page-hero__subtitle">
            From green roof topping to complete mud house construction — we deliver 
            traditional excellence with modern precision across India.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section" id="services-list">
        <div className="container">
          <div className="services__list">
            {services.map((s, i) => (
              <div className={`services__item ${i % 2 !== 0 ? 'services__item--reverse' : ''}`} key={i}>
                <div className="services__item-content">
                  <span className="services__item-icon">{s.icon}</span>
                  <h2 className="services__item-title">{s.title}</h2>
                  <p className="services__item-desc">{s.desc}</p>
                  <ul className="services__item-features">
                    {s.features.map((f, j) => (
                      <li key={j}>
                        <span className="services__check">✦</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn btn--primary">
                    Get Quote →
                  </Link>
                </div>
                <div className="services__item-visual glass-card">
                  <span className="services__item-visual-icon">{s.icon}</span>
                  <p className="services__item-visual-text">{s.title}</p>
                  <p className="services__item-visual-sub">Image coming soon</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section services-benefits" id="services-benefits">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <span className="section__badge">✨ Why Choose Traditional</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>Benefits of Eco Construction</h2>
            <div className="divider divider--center"></div>
          </div>
          <div className="services-benefits__grid">
            {benefits.map((b, i) => (
              <div className="glass-card services-benefits__card" key={i}>
                <span className="services-benefits__icon">{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section services-process" id="services-process">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <span className="section__badge">📋 Our Process</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>How We Work</h2>
            <p className="section__subtitle section__subtitle--center">
              From first call to final delivery — a seamless, transparent process.
            </p>
            <div className="divider divider--center"></div>
          </div>
          <div className="services-process__steps">
            {process.map((p, i) => (
              <div className="services-process__step" key={i}>
                <div className="services-process__number">{p.step}</div>
                <div className="services-process__icon">{p.icon}</div>
                <h3 className="services-process__title">{p.title}</h3>
                <p className="services-process__desc">{p.desc}</p>
                {i < process.length - 1 && <div className="services-process__connector" aria-hidden="true"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="section services-area" id="services-area">
        <div className="container">
          <div className="services-area__card glass-card" style={{ textAlign: 'center' }}>
            <span className="section__badge">🗺️ PAN-India Coverage</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>We Serve All Across India</h2>
            <p className="section__subtitle section__subtitle--center" style={{ marginBottom: 'var(--space-2xl)' }}>
              Currently focused on Tamil Nadu & Karnataka, with rapidly expanding 
              coverage across all Indian states. Our execution team travels to your site.
            </p>
            <Link to="/contact" className="btn btn--accent">
              📞 Enquire for Your Location
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
