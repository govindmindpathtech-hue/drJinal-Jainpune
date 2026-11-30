'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, MapPin, MessageCircle, Phone, Quote, Stethoscope } from 'lucide-react'
import { clinic, directionsUrl, mapEmbedUrl } from '@/lib/clinic-content'
import { ContactLink, FaqAccordion, OfferCard, Reveal, ServiceExplorer, StatusBadge } from '@/components/clinic-interactions'

function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : -16, reduceMotion ? 0 : 16])
  return <motion.figure ref={ref} className="hero-portrait-wrap" style={{ y }}>
    <div className="portrait-placeholder hero-portrait" role="img" aria-label="Placeholder for a real portrait of Dr. Jinal Jain"><span className="placeholder-label"><Stethoscope aria-hidden="true" /> Doctor portrait · replace with approved clinic photo</span><span className="portrait-initials" aria-hidden="true">JJ</span><span className="portrait-caption">A real portrait of Dr. Jinal Jain belongs here</span></div>
    <figcaption className="portrait-index"><span>01</span><span>Meet your family physician</span></figcaption>
  </motion.figure>
}

export function HeroSection() {
  return <section className="hero" id="home"><div className="hero-grain" aria-hidden="true" /><div className="container hero-grid">
    <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" />FAMILY MEDICINE · BANER, PUNE</p><h1>Healthcare that knows <em>your family.</em></h1><p className="hero-tagline">{clinic.tagline}</p><p className="hero-description">Thoughtful, family-focused medical consultation with Dr. Jinal Jain, General and Family Physician.</p>
      <div className="hero-actions"><ContactLink channel="call" href={clinic.phoneLink} className="button button-dark"><Phone aria-hidden="true" /> Call Now</ContactLink><ContactLink channel="whatsapp" href={clinic.whatsappLink} target="_blank" className="button button-light"><MessageCircle aria-hidden="true" /> WhatsApp</ContactLink></div>
      <div className="hero-status-row"><StatusBadge /><span className="status-explainer">Clinic hours · India Standard Time</span></div>
      <div className="trust-strip" aria-label="Doctor credentials and clinic location"><span>{clinic.qualifications[0]}</span><i aria-hidden="true" /><span>DNB (MD) Family Medicine</span><i aria-hidden="true" /><span>Baner, Pune</span></div>
    </div>
    <HeroPhoto />
  </div><a className="hero-scroll" href="#doctor"><span>Explore the clinic</span><ArrowDown aria-hidden="true" /></a></section>
}

export function OfferSection() {
  return <section className="offer-section"><div className="container"><OfferCard /></div></section>
}

export function DoctorSection() {
  return <section className="doctor-section section-pad" id="doctor"><div className="container doctor-grid">
    <Reveal className="doctor-image-column"><div className="portrait-placeholder doctor-portrait" role="img" aria-label="Placeholder for an approved portrait of Dr. Jinal Jain"><span className="placeholder-label"><Stethoscope aria-hidden="true" /> Real doctor portrait to be supplied</span><span className="portrait-initials" aria-hidden="true">JJ</span></div><p className="image-caption">Photography placeholder · use an approved clinic portrait</p></Reveal>
    <Reveal className="doctor-copy" delay={0.08}><p className="eyebrow"><span className="eyebrow-line" />YOUR FAMILY PHYSICIAN</p><h2>Meet <em>Dr. Jinal Jain</em></h2><p className="doctor-lead">General and Family Physician</p><div className="credential-row">{clinic.qualifications.map((qualification) => <span className="credential-badge" key={qualification}><Check aria-hidden="true" />{qualification}</span>)}</div><p className="body-copy">Dr. Jinal Jain holds an MBBS from MUHS and a DNB (MD) in Family Medicine.</p><p className="body-copy">The clinic’s focus is family medicine and consultation across the care areas listed on this page.</p><blockquote className="doctor-quote"><Quote aria-hidden="true" /><p>{clinic.tagline}</p></blockquote></Reveal>
  </div></section>
}

export function ServicesSection() {
  return <section className="services-section section-pad" id="services"><div className="container"><Reveal className="section-intro"><p className="eyebrow"><span className="eyebrow-line" />CONSULTATION AREAS</p><h2>Care for the <em>whole family.</em></h2><p>Explore the consultation categories and services listed by the clinic.</p></Reveal><Reveal delay={0.08}><ServiceExplorer /></Reveal></div></section>
}

export function WhySection() {
  return <section className="why-section section-pad" id="why-us"><div className="container"><Reveal className="section-intro"><p className="eyebrow"><span className="eyebrow-line" />A PRACTICE BUILT AROUND FAMILIES</p><h2>Care that feels <em>considered.</em></h2><p>Clear information, a local clinic, and a personal way to arrange a consultation.</p></Reveal><div className="why-bento">{clinic.reasons.map((reason, index) => <Reveal className={`why-tile why-tile-${index + 1}`} key={reason.number} delay={index * 0.04}><span className="tile-number">{reason.number}</span><h3>{reason.title}</h3><p>{reason.detail}</p>{index === 0 && <Stethoscope className="tile-art" aria-hidden="true" />}</Reveal>)}</div></div></section>
}

export function JourneySection() {
  return <section className="journey-section section-pad"><div className="container"><Reveal className="section-intro"><p className="eyebrow"><span className="eyebrow-line" />HOW TO GET STARTED</p><h2>Four steps to <em>get in touch.</em></h2><p>Appointments are arranged by call or message—not through an online booking form.</p></Reveal><ol className="journey-list">{clinic.journey.map((step, index) => <motion.li key={step.number} className="journey-step" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.07 }}><span className="journey-number">{step.number}</span><span className="journey-connector" aria-hidden="true" /><h3>{step.title}</h3><p>{step.detail}</p></motion.li>)}</ol></div></section>
}

export function ReviewsSection() {
  return <section className="reviews-section section-pad" id="reviews"><div className="container reviews-layout"><Reveal className="reviews-heading"><p className="eyebrow"><span className="eyebrow-line" />PATIENT VOICES</p><h2>Experiences, <em>in their own words.</em></h2><p>We only share real patient feedback with permission.</p></Reveal><Reveal className="review-placeholder" delay={0.08}><Quote aria-hidden="true" /><p>{clinic.reviews.placeholder}</p><span>Replace with real, consented reviews</span><a className="text-action" href={clinic.reviews.googleSearchUrl} target="_blank" rel="noreferrer">Rate us on Google<ArrowUpRight aria-hidden="true" /></a></Reveal></div></section>
}

export function GallerySection() {
  return <section className="gallery-section section-pad" id="gallery"><div className="container"><Reveal className="section-intro"><p className="eyebrow"><span className="eyebrow-line" />A LOOK INSIDE</p><h2>A place to feel <em>at ease.</em></h2><p>Clinic photographs will help you know what to expect when you arrive.</p></Reveal><div className="gallery-grid">{clinic.photos.map((photo, index) => <Reveal className={`gallery-item gallery-item-${photo.shape}`} key={photo.title} delay={index * 0.05}><div className={`gallery-placeholder gallery-placeholder-${index + 1}`} role="img" aria-label={`${photo.title} photo placeholder`}><span className="gallery-number">0{index + 1}</span><span className="placeholder-label"><MapPin aria-hidden="true" />{photo.label}</span></div><p>{photo.title}</p></Reveal>)}</div></div></section>
}

export function FaqSection() {
  return <section className="faq-section section-pad" id="faqs"><div className="container faq-layout"><Reveal className="section-intro faq-intro"><p className="eyebrow"><span className="eyebrow-line" />GOOD TO KNOW</p><h2>Frequently asked <em>questions.</em></h2><p>Clinic details at a glance before you call or visit.</p><a className="text-action" href="#contact">Contact the clinic<ArrowRight aria-hidden="true" /></a></Reveal><Reveal className="faq-content" delay={0.08}><FaqAccordion /></Reveal></div></section>
}

export function ContactSection() {
  return <section className="contact-section section-pad" id="contact"><div className="container"><Reveal className="section-intro"><p className="eyebrow"><span className="eyebrow-line" />VISIT DR. JAIN'S FAMILY HEALTH CENTER</p><h2>Here when your family <em>needs care.</em></h2><p>Appointments are available by call or message only.</p></Reveal><div className="contact-grid"><Reveal className="contact-card"><div className="contact-card-heading"><span className="contact-icon"><MapPin aria-hidden="true" /></span><div><p className="eyebrow">FIND THE CLINIC</p><h3>Baner, Pune</h3></div></div><address>{clinic.address.lines.map((line) => <span key={line}>{line}</span>)}</address><div className="contact-actions"><ContactLink channel="directions" href={directionsUrl} target="_blank" className="button button-dark"><MapPin aria-hidden="true" /> Get directions</ContactLink><ContactLink channel="call" href={clinic.phoneLink} className="button button-outline"><Phone aria-hidden="true" /> Call clinic</ContactLink><ContactLink channel="whatsapp" href={clinic.whatsappLink} target="_blank" className="text-action"><MessageCircle aria-hidden="true" /> Message on WhatsApp<ArrowRight aria-hidden="true" /></ContactLink></div></Reveal>
      <Reveal className="location-card" delay={0.06}><div className="map-frame"><iframe src={mapEmbedUrl} title="Map showing Dr. Jain’s Family Health Center in Baner, Pune" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div><div className="hours-card"><div className="hours-heading"><Clock3 aria-hidden="true" /><h3>Consultation hours</h3><StatusBadge /></div>{clinic.hours.map((slot) => <p className="hours-row" key={slot.label}><span>{slot.label}</span><span>{slot.start} – {slot.end}</span></p>)}<p className="hours-note">Please call or message to arrange an appointment.</p></div></Reveal>
    </div></div></section>
}
