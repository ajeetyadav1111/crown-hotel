export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: `linear-gradient(to bottom, rgba(18,13,8,0.65) 0%, rgba(18,13,8,0.35) 40%, rgba(18,13,8,0.85) 100%),
          url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=80') center/cover no-repeat`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '8rem 2rem 4rem',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div
          className="animate-fadeUp-1"
          style={{
            display: 'inline-block',
            fontFamily: 'var(--font-montserrat)',
            fontSize: '0.65rem',
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: '#C9A84C',
            border: '1px solid #C9A84C',
            padding: '0.4rem 1.2rem',
            marginBottom: '1.5rem',
          }}
        >
          ✦ Bhayandar, Thane ✦
        </div>

        {/* Heading */}
        <h1
          className="animate-fadeUp-2"
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 900,
            lineHeight: 1,
            color: '#fff',
          }}
        >
          The Crown{' '}
          <span style={{ color: '#C9A84C', display: 'block' }}>Business Hotel</span>
        </h1>

        {/* Subtext */}
        <p
          className="animate-fadeUp-2"
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: '1.3rem',
            color: '#d4c5a9',
            margin: '1.5rem 0 2.5rem',
            fontWeight: 300,
            letterSpacing: '0.05em',
          }}
        >
          Luxurious AC Party Halls &nbsp;·&nbsp; Capacity 50 to 500 Guests
        </p>

        {/* Buttons */}
        <div className="animate-fadeUp-3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#banquet"
            style={{
              background: '#C9A84C', color: '#1a1410',
              padding: '0.9rem 2.2rem',
              fontFamily: 'var(--font-montserrat)',
              fontSize: '0.8rem', fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              textDecoration: 'none', borderRadius: '2px',
              transition: 'all 0.3s',
            }}
          >
            Explore Banquet Halls
          </a>
          <a
            href="#contact"
            style={{
              border: '1px solid rgba(201,168,76,0.6)', color: '#C9A84C',
              padding: '0.9rem 2.2rem',
              fontFamily: 'var(--font-montserrat)',
              fontSize: '0.8rem', fontWeight: 500,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              textDecoration: 'none', borderRadius: '2px',
              transition: 'all 0.3s',
            }}
          >
            Get a Quote
          </a>
        </div>
      </div>
    </section>
  )
}
