export default function Contact() {
  return (
    <>
      {/* CTA Section */}
      <section
        id="contact"
        style={{
          background: `linear-gradient(135deg, rgba(18,13,8,0.97) 0%, rgba(35,28,20,0.93) 100%),
            url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80') center/cover`,
          textAlign: 'center',
          padding: '8rem 2rem',
        }}
      >
        <div className="reveal" style={{ maxWidth: 700, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '0.75rem' }}>
            Book Your Event
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff' }}>
            For <em style={{ color: '#C9A84C' }}>Enquiry</em>
          </h2>
          <div className="divider-center" />
          <p style={{ color: '#d4c5a9', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            Call us now to check availability and book your dream venue
          </p>
          <a
            href="tel:9004611695"
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: '#C9A84C',
              fontWeight: 900,
              letterSpacing: '0.05em',
              display: 'block',
              textDecoration: 'none',
              margin: '2rem 0',
              transition: 'color 0.3s',
            }}
          >
            9004611695 / 8928138422
          </a>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="tel:9004611695"
              style={{
                background: '#C9A84C', color: '#1a1410',
                padding: '0.9rem 2.2rem',
                fontFamily: 'var(--font-montserrat)',
                fontSize: '0.8rem', fontWeight: 700,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                textDecoration: 'none', borderRadius: 2,
              }}
            >
              📞 Call Now
            </a>
            <a
              href="https://wa.me/919004611695"
              target="_blank"
              rel="noreferrer"
              style={{
                border: '1px solid rgba(201,168,76,0.6)', color: '#C9A84C',
                padding: '0.9rem 2.2rem',
                fontFamily: 'var(--font-montserrat)',
                fontSize: '0.8rem', fontWeight: 500,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                textDecoration: 'none', borderRadius: 2,
              }}
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Address */}
      <section style={{ background: '#1a1410', padding: '4rem 2rem', textAlign: 'center' }}>
        <div className="reveal" style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontSize: '2rem', color: '#C9A84C', marginBottom: '1rem' }}>📍</div>
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '1rem' }}>
            Find Us
          </p>
          <p style={{ color: '#d4c5a9', fontSize: '1.1rem', lineHeight: 1.8 }}>
            <strong style={{ color: '#F9F4EC' }}>Opp. Chrisand Crown Building,</strong><br />
            Near Golden Nest Circle,<br />
            Bhayandar (E), Thane – 401 105.
          </p>
        </div>
      </section>
    </>
  )
}
