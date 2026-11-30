'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, HeartHandshake, Menu, X } from 'lucide-react'
import { clinic } from '@/lib/clinic-content'
import { AnnouncementBar, ContactLink } from '@/components/clinic-interactions'

const links = [
  ['The doctor', '#doctor'],
  ['Care', '#services'],
  ['Our approach', '#why-us'],
  ['FAQs', '#faqs'],
  ['Location', '#contact'],
]

export default function ClinicHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 28)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <>
    <AnnouncementBar />
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label={`${clinic.name} home`} onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><HeartHandshake aria-hidden="true" /></span>
          <span className="brand-copy"><strong>{clinic.name}</strong><small>{clinic.tagline}</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="primary-navigation" className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <ContactLink channel="call" href={clinic.phoneLink} className="button button-dark nav-call" ><span>Call Now</span><ArrowUpRight aria-hidden="true" /></ContactLink>
        </nav>
      </div>
    </header>
  </>
}
