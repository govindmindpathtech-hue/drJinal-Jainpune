import { HeartHandshake, ShieldCheck } from 'lucide-react'
import ClinicHeader from '@/components/clinic-header'
import { ContactLink, MobileActionBar, MotionProvider } from '@/components/clinic-interactions'
import { clinic, directionsUrl } from '@/lib/clinic-content'
import {
  ContactSection,
  DoctorSection,
  FaqSection,
  GallerySection,
  HeroSection,
  JourneySection,
  OfferSection,
  ReviewsSection,
  ServicesSection,
  WhySection,
} from '@/components/clinic-sections'

const footerLinks = [
  ['The doctor', '#doctor'],
  ['Services', '#services'],
  ['FAQs', '#faqs'],
  ['Contact', '#contact'],
]

export default function ClinicSite() {
  return <MotionProvider>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <ClinicHeader />
    <main id="main-content">
      <HeroSection />
      <OfferSection />
      <DoctorSection />
      <ServicesSection />
      <WhySection />
      <JourneySection />
      <ReviewsSection />
      <GallerySection />
      <FaqSection />
      <ContactSection />
    </main>
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="footer-brand" href="#home" aria-label={`${clinic.name} home`}><span className="brand-mark"><HeartHandshake aria-hidden="true" /></span><span><strong>{clinic.name}</strong><small>{clinic.tagline}</small></span></a>
            <p className="logo-note">Clinic logo placeholder · replace with supplied artwork</p>
          </div>
          <div><p className="footer-heading">Explore</p><nav className="footer-links" aria-label="Footer navigation">{footerLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav></div>
          <div className="footer-contact"><p className="footer-heading">Get in touch</p><p>{clinic.address.lines.map((line) => <span key={line}>{line}<br /></span>)}</p><p><ContactLink channel="call" href={clinic.phoneLink} className="footer-phone">{clinic.phone}</ContactLink><br /><a href={`mailto:${clinic.email}`}>{clinic.email}</a></p><ContactLink channel="directions" href={directionsUrl} target="_blank" className="text-action">Get directions</ContactLink></div>
        </div>
        <div className="footer-disclaimer"><ShieldCheck aria-hidden="true" /><p>{clinic.disclaimer}</p></div>
        <div className="footer-bottom"><p>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p><p>{clinic.secondaryTagline}</p></div>
      </div>
    </footer>
    <MobileActionBar />
  </MotionProvider>
}
