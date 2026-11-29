'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Activity, ArrowDown, ArrowRight, BriefcaseMedical, Check, ChevronDown,
  ClipboardCheck, Clock3, Heart, HeartPulse, Hospital, Mail, Menu, Phone, ShieldCheck,
  Stethoscope, Syringe, UserRound, UsersRound, X,
} from 'lucide-react'

const navItems = [
  ['Home', 'home'], ['About Doctor', 'doctor'], ['About Us', 'about'],
  ['Our Services', 'services'], ['Why Choose Us', 'why-us'], ['FAQs', 'faqs'], ['Contact', 'contact'],
]

const services = [
  { icon: Activity, title: 'Diabetes & Lifestyle Management', description: 'Consultation for diabetes and lifestyle-related concerns, with an emphasis on appropriate monitoring and ongoing management.', list: ['Diabetes management', 'Hypertension management', 'Obesity & metabolic syndrome', 'Weight management', 'Lifestyle counselling', 'Nutrition & diet counselling'] },
  { icon: UsersRound, title: 'Family & General Healthcare', description: 'Family-oriented medical consultation and healthcare guidance for individuals across different age groups.', list: ['General physician consultation', 'Family medicine', 'Child & adolescent health', 'Women’s health', 'Preconception care', 'Geriatric care', 'Preventive health check-ups'] },
  { icon: HeartPulse, title: 'Chronic Disease Management', description: 'Medical guidance and ongoing healthcare support for individuals managing long-term medical conditions.', list: ['Chronic disease management', 'Thyroid & hormonal disorders', 'Kidney health & chronic kidney disease', 'Liver health, fatty liver & hepatitis', 'Heart health risk assessment', 'Bone & joint care'] },
  { icon: ShieldCheck, title: 'Acute & Infectious Disease Care', description: 'Medical consultation for common acute illnesses, infections and related health concerns.', list: ['Infectious disease consultation', 'Fever & infections', 'Respiratory diseases', 'Gastrointestinal disorders', 'Skin & hair concerns', 'Allergy care'] },
  { icon: Syringe, title: 'Preventive & Specialised Healthcare', description: 'Healthcare guidance focused on prevention, health awareness and informed medical decisions.', list: ['Adult vaccination', 'Travel health guidance', 'Vaccination counselling', 'Pre-employment medical certificates', 'Fitness certificates', 'Lab test guidance', 'Medical report interpretation', 'Medication review'] },
  { icon: BriefcaseMedical, title: 'Additional Medical Care', description: 'Additional clinical care and medical guidance based on individual patient requirements.', list: ['Minor procedures', 'Wound care', 'Suturing & dressing', 'Mental health guidance', 'Stress management'] },
]

const faqs = [
  ['Who is Dr. Jinal Jain?', 'Dr. Jinal Jain is a medical professional with an MBBS degree and a DNB (MD) qualification.'],
  ['Where is the health center located?', 'Dr Jain’s Family Health Center is in Baner, Pune, Maharashtra. Please contact the clinic to confirm the exact address before visiting.'],
  ['What are the clinic’s consultation timings?', 'Consultation timings have not been provided here. Please contact the clinic directly to confirm availability.'],
  ['What medical services are available?', 'The clinic focuses on family medicine, diabetes care, preventive healthcare and ongoing medical support. Please enquire about a specific service before planning your visit.'],
  ['Can I consult for diabetes management?', 'Diabetes management is among the clinic’s stated areas of focus. Contact the clinic to arrange a consultation.'],
  ['How can I book an appointment?', 'The clinic’s contact number has not been provided yet. You can submit an enquiry below, but the online form is not connected and does not send or confirm appointments.'],
  ['Does the clinic provide family healthcare consultations?' , 'The center focuses on family-oriented healthcare. Contact the clinic to discuss your family’s needs and available consultations.'],
  ['What should I bring for my first consultation?', 'Bring any relevant previous prescriptions, investigation reports, medication details and identification. The clinic can advise if anything else is needed.'],
]

const approach = [
  ['01', 'Get in touch', 'Contact our clinic to enquire about a consultation.', Phone],
  ['02', 'Schedule your visit', 'Connect with our team to arrange your clinic visit.', Clock3],
  ['03', 'Medical consultation', 'Discuss your health concerns with Dr. Jinal Jain.', Stethoscope],
  ['04', 'Ongoing guidance', 'Receive appropriate medical advice and follow-up recommendations.', ClipboardCheck],
] as const

function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'section-heading-light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export default function ClinicSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [formMessage, setFormMessage] = useState('')

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    setFormMessage('Your details are valid, but online submission is not connected yet. Your enquiry was not sent; please use a confirmed clinic contact method.')
  }

  const clinicSchema = {
    '@context': 'https://schema.org', '@type': 'MedicalClinic',
    name: "Dr Jain's Family Health Center", url: 'https://drjainshealthclinic.in',
    description: 'Family medicine, diabetes care and healthcare consultation in Baner, Pune.',
    areaServed: [{ '@type': 'Place', name: 'Baner, Pune, Maharashtra, India' }],
    medicalSpecialty: 'https://schema.org/PrimaryCare',
    employee: { '@type': 'Physician', name: 'Dr. Jinal Jain', honorificSuffix: 'MBBS, DNB (MD)' },
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }) }} />
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Dr Jain’s Family Health Center home"><span className="brand-mark"><HeartPulse size={23} /></span><span><strong>Dr Jain&apos;s</strong><small>Family Health Center</small></span></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">{navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="button button-small" href="#appointment" onClick={() => setMenuOpen(false)}>Book Appointment <ArrowRight size={15} /></a></nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> DR JAIN&apos;S FAMILY HEALTH CENTER</div><h1>Your trusted family healthcare partner <em>in Baner, Pune.</em></h1><p className="hero-tagline">Care for Every Age, Every Stage.</p><p className="hero-description">Your family&apos;s health deserves thoughtful attention and the right medical guidance. We focus on family medicine, diabetes care, preventive healthcare and ongoing medical support.</p><div className="doctor-line"><span className="doctor-icon"><UserRound size={19} /></span><span><strong>Dr. Jinal Jain</strong><small>MBBS, DNB (MD)</small></span></div><div className="hero-actions"><a className="button" href="#appointment">Book an Appointment <ArrowRight size={17} /></a><a className="button button-outline" href="#contact"><Phone size={16} /> Contact the Clinic</a></div><p className="hero-services">Family Medicine <i /> Diabetes Care <i /> Comprehensive Healthcare</p></div>
          <div className="hero-visual"><div className="hero-image-frame"><Image src="/clinic-consultation.png" alt="Illustrative, AI-generated consultation scene; not a photograph of Dr. Jinal Jain" fill priority sizes="(max-width: 800px) 100vw, 52vw" className="hero-image" /><span className="photo-credit">Illustrative photo · Not Dr. Jinal Jain</span></div><div className="photo-note"><span className="photo-note-icon"><Heart size={18} fill="currentColor" /></span><span><strong>Care that listens</strong><small>Thoughtful, patient-centred guidance</small></span></div><div className="image-caption"><span className="caption-pulse"><HeartPulse size={19} /></span><span><strong>Personal care</strong><small>For every stage of life</small></span></div></div>
        </div><a className="scroll-cue" href="#doctor" aria-label="Scroll to meet the doctor"><ArrowDown size={17} /></a>
      </section>

      <section className="doctor-section section-pad" id="doctor"><div className="container doctor-grid"><div className="doctor-photo-wrap"><div className="doctor-photo"><Image src="/clinic-consultation.png" alt="Illustrative, AI-generated consultation scene; replace with an approved clinic or doctor photograph" fill sizes="(max-width: 760px) 100vw, 44vw" className="cover-image" /><span className="photo-credit">Illustrative photo · Not Dr. Jinal Jain</span></div><div className="credential-float"><span><Stethoscope size={22} /></span><div><strong>Qualified care</strong><small>MBBS · DNB (MD)</small></div></div><div className="photo-blob" /></div><div className="doctor-bio"><SectionHeading eyebrow="MEET YOUR DOCTOR" title="Meet Dr. Jinal Jain" text="Committed to your family’s health and wellbeing." /><p>Dr. Jinal Jain is a qualified medical professional with an MBBS degree and a DNB (MD) qualification.</p><p>At Dr Jain&apos;s Family Health Center, the focus is on patient-centred medical consultation, family healthcare, diabetes management and preventive health guidance. The approach emphasises understanding individual health concerns and supporting patients through their healthcare journey.</p><p>With a commitment to comprehensive family medicine, the clinic aims to make healthcare accessible, approachable and patient-focused.</p><div className="credential-cards"><div><Check size={17} /><strong>MBBS</strong><small>Medical qualification</small></div><div><Check size={17} /><strong>DNB (MD)</strong><small>Postgraduate qualification</small></div><div><Check size={17} /><strong>Family Medicine</strong><small>Patient-focused care</small></div></div><a className="text-link" href="#about">About our health center <ArrowRight size={16} /></a></div></div></section>

      <section className="about-section section-pad" id="about"><div className="container"><SectionHeading eyebrow="A CENTER FOR YOUR FAMILY" title="Healthcare that feels personal" text="A trusted medical professional can make every healthcare decision feel clearer." /><div className="about-intro"><p>Dr Jain&apos;s Family Health Center focuses on family-oriented healthcare, medical consultation, preventive care and support for ongoing health conditions. Our philosophy is centred on understanding patients, encouraging preventive healthcare and building lasting doctor-patient relationships.</p><p>Whether you need general medical consultation, diabetes-related guidance or ongoing healthcare support, our aim is to provide attentive and appropriate medical care.</p></div><div className="about-banner"><div className="banner-heart"><HeartPulse size={27} /></div><div><span>OUR PROMISE</span><h3>Care for Every Age, Every Stage.</h3></div><a href="#services" className="banner-link">Explore our services <ArrowRight size={17} /></a></div><div className="value-grid"><article><span className="value-icon"><Heart size={21} /></span><h3>Patient-centred care</h3><p>We take time to understand your concerns and support informed decisions.</p></article><article><span className="value-icon"><UsersRound size={21} /></span><h3>Family healthcare</h3><p>Thoughtful consultation for individuals and families across life stages.</p></article><article><span className="value-icon"><ShieldCheck size={21} /></span><h3>Preventive guidance</h3><p>Health awareness and practical guidance to support your wellbeing.</p></article></div></div></section>

      <section className="services-section section-pad" id="services"><div className="container"><SectionHeading eyebrow="HOW WE CAN HELP" title="Our medical services" text="Healthcare guidance for everyday medical needs, preventive care and ongoing health management." /><div className="service-grid">{services.map(({ icon: Icon, title, description, list }, index) => <article className="service-card" key={title}><div className="service-top"><span className="service-icon"><Icon size={23} /></span><span className="service-number">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p><ul>{list.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul><a href="#appointment" className="service-link">Enquire about this <ArrowRight size={15} /></a></article>)}</div><p className="service-note"><ShieldCheck size={16} /> The source clinic service poster was not attached. These categories come from the written brief and must be confirmed with the clinic before relying on them. Availability and on-site facilities may vary.</p></div></section>

      <section className="why-section section-pad" id="why-us"><div className="container"><SectionHeading eyebrow="WHY FAMILIES CHOOSE US" title="Your health deserves thoughtful care" text="A considered, approachable experience for your family's healthcare needs." /><div className="why-grid">{[
        [Stethoscope, 'Qualified medical professional', 'Consult with Dr. Jinal Jain, a qualified medical professional.'],[UsersRound, 'Family-oriented healthcare', 'Healthcare consultation and guidance for different stages of life.'],[Heart, 'Patient-centred approach', 'We value understanding individual concerns and providing appropriate guidance.'],[Activity, 'Diabetes & chronic care', 'Medical support for diabetes and ongoing health management.'],[ShieldCheck, 'Preventive healthcare', 'Promoting health awareness and informed healthcare decisions.'],[Hospital, 'Baner, Pune location', 'A neighborhood health center serving the Baner community.'],
      ].map(([Icon, title, text]) => { const ItemIcon = Icon as typeof Heart; return <article className="why-card" key={title as string}><span><ItemIcon size={22} /></span><div><h3>{title as string}</h3><p>{text as string}</p></div></article> })}</div></div></section>

      <section className="approach-section section-pad"><div className="container"><SectionHeading eyebrow="WHAT TO EXPECT" title="Your healthcare journey, made simple" text="From your first enquiry to ongoing care, we’re here to help you take the next step." /><div className="steps-grid">{approach.map(([number, title, text, Icon]) => <article className="step-card" key={number}><div className="step-head"><span className="step-icon"><Icon size={21} /></span><span className="step-number">{number}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="appointment-band" id="appointment"><div className="band-decoration band-decoration-a" /><div className="band-decoration band-decoration-b" /><div className="container band-inner"><div><span className="eyebrow eyebrow-on-dark">HERE FOR YOUR FAMILY</span><h2>Your family&apos;s health comes first.</h2><p>Take the next step. Connect with us for medical consultation and healthcare guidance.</p></div><div className="band-actions"><a className="button button-white" href="#contact">Send an Enquiry <ArrowRight size={17} /></a><a className="button button-band-outline" href="#contact"><Phone size={16} /> Contact the Clinic</a></div></div></section>

      <section className="faq-section section-pad" id="faqs"><div className="container faq-layout"><div className="faq-aside"><SectionHeading eyebrow="NEED TO KNOW?" title="Frequently asked questions" text="A few helpful details before you get in touch." /><div className="faq-contact-card"><span className="faq-contact-icon"><Phone size={20} /></span><h3>Still have a question?</h3><p>Our clinic team can help you with your enquiry.</p><a className="text-link" href="#contact">Get in touch <ArrowRight size={15} /></a></div></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? 'faq-open' : ''}`} key={question}><button className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span><b>{String(index + 1).padStart(2, '0')}</b>{question}</span><ChevronDown size={19} /></button>{openFaq === index && <div className="faq-answer"><p>{answer}</p></div>}</div>)}</div></div></section>

      <section className="contact-section section-pad" id="contact"><div className="container"><SectionHeading eyebrow="WE’RE HERE TO HELP" title="Get in touch with us" text="Reach out to ask about a consultation or learn more about the clinic." /><div className="contact-grid"><div className="contact-details"><h3>Dr Jain&apos;s Family Health Center</h3><p className="contact-lead">Your family’s healthcare partner in Baner, Pune.</p><div className="contact-detail"><span><Hospital size={19} /></span><div><strong>Clinic location</strong><p>Baner, Pune, Maharashtra, India<br/><small>Exact street address to be confirmed by clinic</small></p></div></div><div className="contact-detail"><span><Phone size={19} /></span><div><strong>Contact number</strong><p>Not provided yet — please confirm with the clinic.</p></div></div><div className="contact-detail"><span><Mail size={19} /></span><div><strong>Email address</strong><p>Email not provided yet — please confirm with the clinic.</p></div></div><div className="contact-detail"><span><Clock3 size={19} /></span><div><strong>Consultation timings</strong><p>Please contact the clinic to confirm timings.</p></div></div><div className="map-placeholder"><div className="map-pattern"/><span className="map-pin"><Hospital size={20} /></span><div className="map-text"><strong>Baner, Pune</strong><small>Exact clinic location to be confirmed</small></div><span className="map-label">LOCATION</span></div></div>
        <div className="form-card"><div className="form-heading"><span className="form-icon"><ClipboardCheck size={20} /></span><div><h3>Appointment enquiry</h3><p>Share a few details and we’ll be in touch.</p></div></div><form onSubmit={submitEnquiry} noValidate><div className="form-row"><label>Full name<input name="name" autoComplete="name" placeholder="Your name" required minLength={2} /></label><label>Mobile number<input name="phone" autoComplete="tel" inputMode="tel" placeholder="10-digit mobile number" required pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" /></label></div><div className="form-row"><label>Email address <span className="optional">Optional</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label><label>Preferred consultation date <span className="optional">Optional</span><input name="date" type="date" /></label></div><label>Message / health concern <span className="optional">Optional</span><textarea name="message" rows={4} placeholder="How can we help? Please avoid sharing sensitive medical information here." /></label><button className="button form-submit" type="submit">Submit Appointment Enquiry <ArrowRight size={16} /></button>{formMessage && <p className="form-feedback" role="status">{formMessage}</p>}<p className="form-disclaimer">This form is not connected to a booking system yet. Submission does not confirm an appointment.</p></form></div></div></div></section>

      <section className="disclaimer"><div className="container"><ShieldCheck size={18} /><p><strong>Medical information disclaimer</strong><br/>The information on this website is intended for general informational purposes only. It does not replace professional medical consultation, diagnosis or treatment. Please consult a qualified medical professional for individual healthcare advice.</p></div></section>
    </main>

    <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#home"><span className="brand-mark"><HeartPulse size={23} /></span><span><strong>Dr Jain&apos;s</strong><small>Family Health Center</small></span></a><p>Thoughtful, family-oriented healthcare and guidance in Baner, Pune.</p><span className="footer-tagline">Care for Every Age, Every Stage.</span></div><div className="footer-col"><h3>Explore</h3><a href="#doctor">About Dr. Jain</a><a href="#about">About our center</a><a href="#services">Medical services</a><a href="#why-us">Why choose us</a><a href="#faqs">FAQs</a></div><div className="footer-col"><h3>Care areas</h3><a href="#services">Family healthcare</a><a href="#services">Diabetes care</a><a href="#services">Preventive guidance</a><a href="#services">Chronic care</a><a href="#appointment">Appointment enquiry</a></div><div className="footer-col footer-contact"><h3>Contact</h3><p>Baner, Pune<br/>Maharashtra, India</p><a href="#contact">Phone details to be confirmed</a><a href="#contact">Consultation hours to be confirmed</a></div></div><div className="container footer-bottom"><span>© 2026 Dr Jain&apos;s Family Health Center. All Rights Reserved.</span><a href="#contact">Privacy Policy <span>(placeholder)</span></a><a className="back-top" href="#home">Back to top ↑</a></div></footer>
    <div className="mobile-actions"><a href="#contact"><Phone size={17} /> Contact</a><a href="#appointment"><ClipboardCheck size={17} /> Book Appointment</a></div>
  </>
}
