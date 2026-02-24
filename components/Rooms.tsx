const rooms = [
  {
    type: 'Room Type',
    name: 'Deluxe Room',
    desc: 'Comfortable and elegantly furnished with modern amenities for a relaxing stay.',
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
  },
  {
    type: 'Room Type',
    name: 'Super Deluxe Room',
    desc: 'Spacious rooms with premium finishes, offering the perfect balance of luxury and comfort.',
    img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
  },
  {
    type: 'Room Type',
    name: 'Suite Room',
    desc: 'The pinnacle of luxury — expansive suites with separate living areas and royal décor.',
    img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80',
  },
]

export default function Rooms() {
  return (
    <section id="rooms" style={{ background: '#231c14', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '0.75rem' }}>
            Accommodation
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff' }}>
            Stay in <em style={{ color: '#C9A84C' }}>Luxury</em>
          </h2>
          <div className="divider-center" />
        </div>

        <div className="rooms-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {rooms.map((room) => (
            <div
              key={room.name}
              className="reveal room-card"
              style={{ border: '1px solid rgba(201,168,76,0.2)', overflow: 'hidden', borderRadius: 2, transition: 'transform 0.4s' }}
            >
              <img
                src={room.img}
                alt={room.name}
                style={{ width: '100%', height: 200, objectFit: 'cover', filter: 'brightness(0.85)' }}
              />
              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: '0.5rem' }}>
                  {room.type}
                </div>
                <div style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', color: '#fff' }}>{room.name}</div>
                <div style={{ color: '#d4c5a9', fontSize: '0.95rem', marginTop: '0.5rem', lineHeight: 1.6 }}>{room.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .room-card:hover { transform: translateY(-6px) !important; }
        @media (max-width: 900px) {
          .rooms-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
