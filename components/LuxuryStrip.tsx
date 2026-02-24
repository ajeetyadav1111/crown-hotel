export default function LuxuryStrip() {
  return (
    <div
      style={{
        background: '#C9A84C',
        padding: '0.9rem 2rem',
        textAlign: 'center',
        fontFamily: 'var(--font-montserrat)',
        fontSize: '0.75rem',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        color: '#1a1410',
        fontWeight: 700,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1.5rem',
        flexWrap: 'wrap',
      }}
    >
      <span>✦ Weddings</span>
      <span style={{ opacity: 0.4 }}>|</span>
      <span>Receptions</span>
      <span style={{ opacity: 0.4 }}>|</span>
      <span>Conferences</span>
      <span style={{ opacity: 0.4 }}>|</span>
      <span>Birthday Parties</span>
      <span style={{ opacity: 0.4 }}>|</span>
      <span>Haldi Ceremonies</span>
      <span style={{ opacity: 0.4 }}>|</span>
      <span>Corporate Events ✦</span>
    </div>
  )
}
