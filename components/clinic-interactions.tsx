'use client'

import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { track } from '@vercel/analytics'
import { ArrowDownRight, ArrowRight, Check, ChevronDown, Clock3, HeartPulse, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { clinic, directionsUrl } from '@/lib/clinic-content'

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduceMotion ? 0 : 0.55, delay }}>{children}</motion.div>
}

export function ContactLink({ href, channel, className, children, target }: { href: string; channel: 'call' | 'whatsapp' | 'directions'; className: string; children: ReactNode; target?: '_blank' }) {
  return <a href={href} className={className} target={target} rel={target ? 'noreferrer' : undefined} onClick={() => track(`clinic_${channel}_click`)}>{children}</a>
}

export function StatusBadge() {
  const [status, setStatus] = useState<{ open: boolean; message: string } | null>(null)

  useEffect(() => {
    function updateStatus() {
      const time = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
      const [hour, minute] = time.split(':').map(Number)
      const now = hour * 60 + minute
      const active = clinic.hours.find(({ startMinutes, endMinutes }) => now >= startMinutes && now < endMinutes)
      const next = clinic.hours.find(({ startMinutes }) => now < startMinutes)
      setStatus(active
        ? { open: true, message: `Open now · until ${active.end}` }
        : { open: false, message: next ? `Closed · opens ${next.start}` : `Closed · opens ${clinic.hours[0].start}` })
    }

    updateStatus()
    const timer = window.setInterval(updateStatus, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return <span className={`status-badge ${status?.open ? 'is-open' : 'is-closed'}`} aria-live="polite"><span className="status-dot" />{status ? status.message : 'Clinic hours · IST'}</span>
}

export function AnnouncementBar() {
  const [visible, setVisible] = useState<boolean>(clinic.offer.enabled)
  if (!visible) return null
  return <div className="announcement-bar"><p><span className="announcement-kicker">{clinic.offer.title}</span><span>{clinic.offer.dateLabel} · {clinic.offer.discount} for age 65+</span></p><ContactLink channel="call" href={clinic.phoneLink} className="announcement-link">{clinic.offer.cta}<ArrowRight aria-hidden="true" /></ContactLink><button className="announcement-close" onClick={() => setVisible(false)} aria-label="Dismiss seasonal announcement"><X aria-hidden="true" /></button></div>
}

export function OfferCard() {
  const [visible, setVisible] = useState<boolean>(clinic.offer.enabled)
  if (!visible) return null
  return <motion.aside className="offer-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} aria-label={`${clinic.offer.title} offer`}>
    <div className="offer-stamp" aria-hidden="true"><HeartPulse /></div>
    <div className="offer-copy"><span className="eyebrow">{clinic.offer.title} · {clinic.offer.dateLabel}</span><h2>{clinic.offer.discount}</h2><p>{clinic.offer.eligibility}. Call the clinic to ask about the offer.</p></div>
    <ContactLink channel="call" href={clinic.phoneLink} className="text-action">{clinic.offer.cta}<ArrowRight aria-hidden="true" /></ContactLink>
    <button className="offer-close" onClick={() => setVisible(false)} aria-label="Dismiss Geriatric Week offer"><X aria-hidden="true" /></button>
  </motion.aside>
}

export function ServiceExplorer() {
  const [selected, setSelected] = useState(0)
  const reduceMotion = useReducedMotion()
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const next = (selected + direction + clinic.services.length) % clinic.services.length
    setSelected(next)
    document.getElementById(`service-tab-${clinic.services[next].id}`)?.focus()
  }
  const service = clinic.services[selected]
  return <div className="service-explorer">
    <div className="service-tabs" role="tablist" aria-label="Healthcare service categories">{clinic.services.map((item, index) => <button id={`service-tab-${item.id}`} key={item.id} type="button" role="tab" aria-selected={selected === index} aria-controls="service-panel" tabIndex={selected === index ? 0 : -1} className={selected === index ? 'service-tab is-active' : 'service-tab'} onClick={() => setSelected(index)} onKeyDown={handleKeyDown}>{item.short}</button>)}</div>
    <div id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${service.id}`} className="service-panel">
      <AnimatePresence mode="wait" initial={false}><motion.div key={service.id} initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.24 }}>
        <span className="service-index">0{selected + 1} / 06</span><h3>{service.title}</h3><p>{service.description}</p><ul className="service-list">{service.services.map((entry) => <li key={entry}><Check aria-hidden="true" />{entry}</li>)}</ul><ContactLink channel="whatsapp" href={clinic.whatsappLink} target="_blank" className="text-action">Ask about this service<ArrowRight aria-hidden="true" /></ContactLink>
      </motion.div></AnimatePresence>
    </div>
  </div>
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()
  return <div className="faq-list">{clinic.faqs.map((item, index) => {
    const open = openIndex === index
    const answerId = `faq-answer-${index}`
    return <article className={`faq-item ${open ? 'is-open' : ''}`} key={item.question}>
      <h3><button type="button" className="faq-trigger" aria-expanded={open} aria-controls={answerId} onClick={() => setOpenIndex(open ? null : index)}><span className="faq-number">{String(index + 1).padStart(2, '0')}</span><span>{item.question}</span><ChevronDown aria-hidden="true" /></button></h3>
      <AnimatePresence initial={false}>{open && <motion.div id={answerId} className="faq-answer" key="answer" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.25 }}><p>{item.answer}</p></motion.div>}</AnimatePresence>
    </article>
  })}</div>
}

export function MobileActionBar() {
  return <nav className="mobile-action-bar" aria-label="Quick clinic actions">
    <ContactLink channel="call" href={clinic.phoneLink} className="mobile-action"><Phone aria-hidden="true" /><span>Call</span></ContactLink>
    <ContactLink channel="whatsapp" href={clinic.whatsappLink} target="_blank" className="mobile-action"><MessageCircle aria-hidden="true" /><span>WhatsApp</span></ContactLink>
    <ContactLink channel="directions" href={directionsUrl} target="_blank" className="mobile-action"><ArrowDownRight aria-hidden="true" /><span>Directions</span></ContactLink>
  </nav>
}

export function ScrollCue() {
  return <a className="scroll-cue" href="#doctor" aria-label="Scroll to meet Dr. Jinal Jain"><Clock3 aria-hidden="true" /></a>
}
