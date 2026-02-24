export default function Footer() {
  return (
    <footer
      style={{
        background: '#0d0a06',
        borderTop: '1px solid rgba(201,168,76,0.15)',
        padding: '2rem',
        textAlign: 'center',
        fontFamily: 'var(--font-montserrat)',
        fontSize: '0.75rem',
        color: 'rgba(212,197,169,0.4)',
        letterSpacing: '0.1em',
      }}
    >
      © {new Date().getFullYear()}{' '}
      <span style={{ color: '#C9A84C' }}>The Crown Business Hotel</span>{' '}
      · All Rights Reserved · Ashwini Banquet Hall, Bhayandar
    </footer>
  )
}
