import { studioConfig } from '../config/studioConfig'

export function buildLocalBusinessJsonLd() {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['ExerciseGym', 'HealthAndBeautyBusiness', 'LocalBusiness'],
    name: studioConfig.businessName,
    description: studioConfig.seo.description,
    url: studioConfig.seo.siteUrl,
    telephone: studioConfig.contact.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${studioConfig.contact.landmark}, ${studioConfig.contact.addressLine}`,
      addressLocality: 'Malkajgiri, Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    hasMap: studioConfig.contact.googleMapsUrl,
    areaServed: [
      { '@type': 'Place', name: 'Safilguda, Hyderabad' },
      { '@type': 'Place', name: 'Malkajgiri, Hyderabad' },
      { '@type': 'Place', name: 'East Anandbagh, Hyderabad' },
      { '@type': 'Place', name: 'Neredmet, Hyderabad' },
    ],
  }

  return schema
}
