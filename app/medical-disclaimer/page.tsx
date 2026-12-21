import type { Metadata } from 'next'
import ClinicHeader from '@/components/clinic-header'
import { ClinicFooter } from '@/components/clinic-site'

export const metadata: Metadata = {
  title: 'Medical Disclaimer | Dr. Jain\'s Family Health Center',
  description: 'Medical information disclaimer for Dr. Jain\'s Family Health Center website.',
  alternates: { canonical: 'https://www.drjainshealthclinic.in/medical-disclaimer' },
}

export default function MedicalDisclaimerPage() {
  return <>
    <ClinicHeader />
    <main className="policy-page">
      <div className="container policy-content">
        <p className="eyebrow"><span className="eyebrow-line" />DR. JAIN&apos;S FAMILY HEALTH CENTER</p>
        <h1>Medical Disclaimer</h1>
        <p>The information on this website is for general informational purposes only. It describes the clinic, its listed consultation areas, and general ways to arrange an appointment. It is not a diagnosis, prescription, or substitute for professional medical consultation.</p>
        <h2>Seek individual medical advice</h2>
        <p>A qualified healthcare professional should assess your symptoms and medical history before decisions are made about diagnosis or treatment. Do not delay or disregard professional medical advice because of information found on this website.</p>
        <h2>Medical emergencies</h2>
        <p>If you or someone else is experiencing a medical emergency, call the local emergency number or go immediately to the nearest hospital emergency department. This website does not provide emergency medical services or emergency response.</p>
        <h2>Appointments and services</h2>
        <p>Descriptions of consultation categories and services do not guarantee availability or suitability for a particular individual. Confirm appointments, fees, and clinical services directly with the clinic.</p>
      </div>
    </main>
    <ClinicFooter />
  </>
}
