"use client"
import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import LuxuryStrip from '@/components/LuxuryStrip'
import About from '@/components/About'
import Banquet from '@/components/Banquet'
import Events from '@/components/Events'
import Rooms from '@/components/Rooms'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  useEffect(() => {
    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LuxuryStrip />
        <About />
        <Banquet />
        <Events />
        <Rooms />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
