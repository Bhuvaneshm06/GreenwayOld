import './Projects.css';

const projects = [
  {
    title: 'Heritage Resort Roof',
    location: 'Ooty, Tamil Nadu',
    area: '2,500 sq.ft',
    type: 'Green Roof Topping',
    icon: '🏡',
    desc: 'Complete green roof installation for a heritage resort, providing natural insulation and stunning visual appeal.',
    tags: ['Resort', 'Green Roof', 'Heritage'],
  },
  {
    title: 'Eco Farm House',
    location: 'Coorg, Karnataka',
    area: '1,800 sq.ft',
    type: 'Mud House Construction',
    icon: '🏠',
    desc: 'A beautiful farm house built entirely with mud architecture techniques, blending with the natural landscape.',
    tags: ['Farm House', 'Mud House', 'Eco'],
  },
  {
    title: 'Luxury Eco Stay',
    location: 'Munnar, Kerala',
    area: '3,200 sq.ft',
    type: 'Eco Architecture',
    icon: '🎋',
    desc: 'Premium eco-stay rooms with traditional finishing, designed for luxury hospitality with minimal environmental impact.',
    tags: ['Hotel', 'Luxury', 'Eco Stay'],
  },
  {
    title: 'Traditional Park Shelter',
    location: 'Mysore, Karnataka',
    area: '800 sq.ft',
    type: 'Traditional Finishing',
    icon: '🪵',
    desc: 'Beautifully crafted park shelters with traditional roof design, creating a cultural landmark within the park.',
    tags: ['Park', 'Traditional', 'Public'],
  },
  {
    title: 'Wellness Retreat Centre',
    location: 'Pondicherry',
    area: '4,000 sq.ft',
    type: 'Eco Architecture',
    icon: '🧘',
    desc: 'A serene wellness retreat designed with eco-architecture principles — natural ventilation, earthen walls, and green roofing.',
    tags: ['Retreat', 'Wellness', 'Premium'],
  },
  {
    title: 'Boutique Hotel Roofing',
    location: 'Kodaikanal, Tamil Nadu',
    area: '1,500 sq.ft',
    type: 'Green Roof Topping',
    icon: '🏨',
    desc: 'Green roof installation for a boutique hill-station hotel, enhancing both aesthetics and energy efficiency.',
    tags: ['Hotel', 'Green Roof', 'Hill Station'],
  },
];

export default function Projects() {
  return (
    <div className="projects-page" id="page-projects">
      {/* Page Hero */}
      <section className="page-hero" id="projects-hero">
        <div className="page-hero__bg" aria-hidden="true"></div>
        <div className="container page-hero__content">
          <span className="section__badge">📸 Our Portfolio</span>
          <h1 className="page-hero__title">Our Projects</h1>
          <p className="page-hero__subtitle">
            Explore our completed works across India — from heritage resort roofs 
            to luxury eco-stays and mud house constructions.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section" id="projects-grid">
        <div className="container">
          <div className="projects__grid">
            {projects.map((p, i) => (
              <div className="projects__card glass-card" key={i}>
                {/* Image placeholder */}
                <div className="projects__card-image">
                  <span className="projects__card-image-icon">{p.icon}</span>
                  <span className="projects__card-image-text">Photo coming soon</span>
                </div>

                <div className="projects__card-content">
                  <div className="projects__card-type">{p.type}</div>
                  <h3 className="projects__card-title">{p.title}</h3>
                  <p className="projects__card-desc">{p.desc}</p>

                  <div className="projects__card-meta">
                    <span className="projects__card-meta-item">📍 {p.location}</span>
                    <span className="projects__card-meta-item">📐 {p.area}</span>
                  </div>

                  <div className="projects__card-tags">
                    {p.tags.map((tag, j) => (
                      <span className="projects__tag" key={j}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="section projects-testimonials" id="projects-testimonials">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <span className="section__badge">💬 Client Words</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>What Our Clients Say</h2>
            <div className="divider divider--center"></div>
          </div>
          <div className="projects-testimonials__grid">
            {[
              { text: 'GreenWay transformed our resort with their green roof solutions. The natural cooling effect has reduced our AC costs significantly!', name: 'Resort Owner', loc: 'Tamil Nadu' },
              { text: 'The mud house they built for our farm is stunning. Guests love the traditional feel with modern comfort. Highly recommended!', name: 'Farm House Client', loc: 'Karnataka' },
              { text: 'Professional team, transparent pricing, and excellent execution. Our eco-stay has become the top-rated property in the area!', name: 'Hotel Developer', loc: 'Kerala' },
            ].map((t, i) => (
              <div className="glass-card projects-testimonial" key={i}>
                <div className="projects-testimonial__quote">"</div>
                <p className="projects-testimonial__text">{t.text}</p>
                <div className="projects-testimonial__author">
                  <div className="projects-testimonial__avatar">👤</div>
                  <div>
                    <p className="projects-testimonial__name">{t.name}</p>
                    <p className="projects-testimonial__loc">{t.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
