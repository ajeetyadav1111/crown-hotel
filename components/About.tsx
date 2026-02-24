export default function About() {
  return (
    <section id="about" style={{ background: '#1a1410', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}
        className="about-grid">
        {/* Image */}
        <div style={{ position: 'relative' }} className="reveal">
          <img
            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80"
            alt="Ashwini Banquet Hall"
            style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', borderRadius: 2, filter: 'brightness(0.9) contrast(1.05)' }}
          />
          <div style={{
            position: 'absolute', bottom: '-1.5rem', right: '-1.5rem',
            background: '#C9A84C', color: '#1a1410',
            padding: '1.5rem', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>500+</div>
            <div style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Max Guests</div>
          </div>
        </div>

        {/* Text */}
        <div className="reveal">
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '0.75rem' }}>
            Welcome to
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
            Ashwini <em style={{ color: '#C9A84C' }}>Banquet Hall</em>
          </h2>
          <div className="divider" />
          <p style={{ color: '#d4c5a9', lineHeight: 1.9, fontSize: '1.1rem', marginBottom: '1.25rem' }}>
            Nestled in the heart of Bhayandar, The Crown Business Hotel presents the magnificent{' '}
            <strong style={{ color: '#F9F4EC' }}>Ashwini Banquet Hall I & II</strong> — a premier venue where celebrations come to life with grandeur and elegance.
          </p>
          <p style={{ color: '#d4c5a9', lineHeight: 1.9, fontSize: '1.1rem', marginBottom: '2rem' }}>
            Our state-of-the-art air-conditioned halls are designed to host events of all scales, from intimate gatherings of 50 to spectacular celebrations of 500 guests.
          </p>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              { num: '2', label: 'Hall Options' },
              { num: '500', label: 'Max Capacity' },
              { num: 'AC', label: 'Fully Cooled' },
            ].map((s) => (
              <div key={s.label} style={{ borderTop: '1px solid rgba(201,168,76,0.3)', paddingTop: '1rem' }}>
                <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '2rem', color: '#C9A84C', fontWeight: 700 }}>{s.num}</div>
                <div style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#d4c5a9', marginTop: '0.2rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
