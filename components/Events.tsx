const events = [
  'Weddings & Receptions',
  'Ring Ceremony',
  'Engagement',
  'Haldi Ceremony',
  'Get Together Party',
  'Birthday Party',
]

export default function Events() {
  return (
    <section id="events" style={{ background: '#1a1410', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '3rem' }}>
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '0.75rem' }}>
            Occasions We Host
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff' }}>
            Every <em style={{ color: '#C9A84C' }}>Celebration</em> Deserves Us
          </h2>
          <div className="divider" />
        </div>

        <div
          className="reveal events-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'rgba(201,168,76,0.1)',
            border: '1px solid rgba(201,168,76,0.1)',
          }}
        >
          {events.map((event) => (
            <div
              key={event}
              className="event-item"
              style={{
                background: '#1a1410',
                padding: '2rem 1.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'background 0.3s',
              }}
            >
              <div style={{ width: 8, height: 8, background: '#C9A84C', borderRadius: 1, flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.15rem', fontStyle: 'italic', color: '#F9F4EC' }}>
                {event}
              </span>
            </div>
          ))}
          {/* Conferences - full width */}
          <div
            className="event-item"
            style={{
              background: '#1a1410',
              padding: '2rem 1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              gridColumn: '1 / -1',
              transition: 'background 0.3s',
            }}
          >
            <div style={{ width: 8, height: 8, background: '#C9A84C', borderRadius: 1, flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.5rem', fontStyle: 'italic', color: '#F9F4EC' }}>
              Conferences & Corporate Events
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .event-item:hover { background: rgba(201,168,76,0.06) !important; }
        @media (max-width: 768px) {
          .events-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 500px) {
          .events-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
