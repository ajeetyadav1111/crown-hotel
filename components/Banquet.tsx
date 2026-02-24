const halls = [
  {
    icon: '🏛️',
    title: 'Ashwini Hall I',
    desc: 'Our flagship hall — a grand, ornately decorated space perfect for large weddings, receptions, and corporate galas. Accommodates up to 500 guests with a royal atmosphere.',
  },
  {
    icon: '✨',
    title: 'Ashwini Hall II',
    desc: 'A beautifully designed intimate hall ideal for smaller celebrations, pre-wedding functions, conferences, and exclusive gatherings of 50 to 250 guests.',
  },
  {
    icon: '❄️',
    title: 'Fully Air Conditioned',
    desc: 'Both halls feature powerful, centralized air conditioning ensuring your guests remain comfortable throughout the event in any weather or season.',
  },
]

export default function Banquet() {
  return (
    <section id="banquet" style={{ background: '#231c14', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '0.75rem' }}>
            Our Venues
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff' }}>
            Luxurious <em style={{ color: '#C9A84C' }}>Banquet Halls</em>
          </h2>
          <div className="divider-center" />
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {halls.map((hall) => (
            <div
              key={hall.title}
              className="reveal banquet-card"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(201,168,76,0.15)',
                padding: '2.5rem 2rem',
                borderRadius: 2,
                transition: 'all 0.4s',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{hall.icon}</div>
              <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', color: '#C9A84C', marginBottom: '0.75rem' }}>{hall.title}</div>
              <div style={{ color: '#d4c5a9', fontSize: '1rem', lineHeight: 1.7 }}>{hall.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .banquet-card:hover {
          border-color: rgba(201,168,76,0.4) !important;
          transform: translateY(-4px);
          background: rgba(201,168,76,0.05) !important;
        }
      `}</style>
    </section>
  )
}
