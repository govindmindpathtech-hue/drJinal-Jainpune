import ClinicSite from '@/components/clinic-site'
import { clinic } from '@/lib/clinic-content'

const clinicUrl = 'https://www.drjainshealthclinic.in'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['MedicalClinic', 'LocalBusiness'],
      '@id': `${clinicUrl}/#clinic`,
      name: clinic.name,
      url: clinicUrl,
      telephone: '+91 74105 92065',
      email: clinic.email,
      description: 'General and family physician consultations in Baner, Pune.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Shop No. 22, Platinum 9 Mall, Ground Floor, No. 52/5, Sr. 1, Pashan-Sus Road, near Audi Showroom',
        addressLocality: 'Baner, Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411045',
        addressCountry: 'IN',
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address.mapQuery)}`,
      additionalProperty: clinic.hours.map((slot) => ({
        '@type': 'PropertyValue',
        name: `${slot.label} consultation hours`,
        value: `${slot.start} to ${slot.end}`,
      })),
      openingHoursSpecification: clinic.hours.map((slot) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: slot.label === 'Morning' ? '10:00' : '16:00',
        closes: slot.label === 'Morning' ? '14:00' : '20:00',
      })),
      medicalSpecialty: 'Family medicine',
      areaServed: { '@type': 'Place', name: 'Baner, Pune, Maharashtra, India' },
      employee: { '@id': `${clinicUrl}/#physician` },
    },
    {
      '@type': 'Physician',
      '@id': `${clinicUrl}/#physician`,
      name: clinic.doctor,
      url: clinicUrl,
      telephone: '+91 74105 92065',
      email: clinic.email,
      jobTitle: clinic.designation,
      honorificSuffix: 'MBBS (MUHS), DNB (MD) Family Medicine',
      medicalSpecialty: 'Family medicine',
      worksFor: { '@id': `${clinicUrl}/#clinic` },
    },
  ],
}

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: clinic.faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}

function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqStructuredData) }} />
    <ClinicSite />
  </>
}
