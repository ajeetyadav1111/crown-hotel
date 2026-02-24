"use client"
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header style={{ background: 'rgba(18,13,8,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(201,168,76,0.2)' }}
      className="fixed top-0 w-full z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between" aria-label="Main Navigation">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 text-decoration-none">
          <span style={{ fontSize: '1.6rem' }}>👑</span>
          <div>
            <p style={{ fontFamily: 'var(--font-playfair)', color: '#C9A84C', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', lineHeight: 1.1 }}>
              THE CROWN
            </p>
            <p style={{ fontFamily: 'var(--font-montserrat)', color: '#d4c5a9', fontSize: '0.6rem', letterSpacing: '0.2em', fontWeight: 300 }}>
              BUSINESS HOTEL
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['About', 'Banquet', 'Events', 'Rooms'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.72rem', letterSpacing: '0.15em', color: '#d4c5a9', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
              onMouseLeave={e => (e.currentTarget.style.color = '#d4c5a9')}
            >
              {item}
            </Link>
          ))}
          <a
            href="#contact"
            style={{ background: '#C9A84C', color: '#1a1410', fontFamily: 'var(--font-montserrat)', fontSize: '0.72rem', letterSpacing: '0.12em', fontWeight: 700, textTransform: 'uppercase', padding: '0.5rem 1.25rem', borderRadius: '2px', textDecoration: 'none', transition: 'background 0.3s' }}
          >
            Enquiry
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" style={{ background: 'none', border: 'none', color: '#C9A84C', cursor: 'pointer' }} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{ background: '#0d0a06', borderTop: '1px solid rgba(201,168,76,0.1)' }} className="md:hidden px-6 py-6 flex flex-col gap-5">
          {['About', 'Banquet', 'Events', 'Rooms', 'Contact'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              style={{ fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem', letterSpacing: '0.2em', color: '#d4c5a9', textTransform: 'uppercase', textDecoration: 'none' }}
            >
              {item}
            </Link>
          ))}
          <a
            href="tel:9004611695"
            style={{ background: '#C9A84C', color: '#1a1410', fontFamily: 'var(--font-montserrat)', fontSize: '0.8rem', fontWeight: 700, padding: '0.75rem', borderRadius: '2px', textAlign: 'center', textDecoration: 'none' }}
          >
            📞 Call Now
          </a>
        </div>
      )}
    </header>
  )
}
