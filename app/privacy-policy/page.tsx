import type { Metadata } from 'next'
import ClinicHeader from '@/components/clinic-header'
import { ClinicFooter } from '@/components/clinic-site'

export const metadata: Metadata = {
  title: 'Privacy Policy | Dr. Jain\'s Family Health Center',
  description: 'Privacy information for Dr. Jain\'s Family Health Center website visitors.',
  alternates: { canonical: 'https://www.drjainshealthclinic.in/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return <>
    <ClinicHeader />
    <main className="policy-page">
      <div className="container policy-content">
        <p className="eyebrow"><span className="eyebrow-line" />DR. JAIN&apos;S FAMILY HEALTH CENTER</p>
        <h1>Privacy Policy</h1>
        <p>This website provides clinic information and links for contacting Dr. Jain&apos;s Family Health Center by telephone or WhatsApp.</p>
        <h2>Information you provide</h2>
        <p>If you call, email, or message the clinic, the clinic may receive the information you choose to share, including your name and contact or health details. A website appointment form is not used. Please avoid sending sensitive medical information unless you are communicating directly with the clinic through a channel you choose.</p>
        <h2>Website and third-party services</h2>
        <p>The website may use analytics or hosting services that collect standard technical information, such as page requests or device data. Google Maps is embedded on the location section and may process information according to Google&apos;s own privacy terms when loaded.</p>
        <h2>How information is used</h2>
        <p>Information submitted to the clinic is used to respond to enquiries, arrange consultations, and provide patient care where applicable. This website does not promise or guarantee a particular outcome from sharing information.</p>
        <h2>Contact</h2>
        <p>For privacy questions or requests, contact <a href="mailto:Drjainhealthcarecenter@gmail.com">Drjainhealthcarecenter@gmail.com</a> or call <a href="tel:+917410592065">+91 74105 92065</a>.</p>
      </div>
    </main>
    <ClinicFooter />
  </>
}
