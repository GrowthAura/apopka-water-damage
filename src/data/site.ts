// Site-wide facts. Brand, phone and service area only — no street address
// (service-area business), no invented facts.
export const SITE = {
  domain: 'https://waterdamagerestorationapopkafl.site',
  brand: 'Apopka Water Damage Restoration',
  phone: '(407) 787-9139',
  tel: 'tel:+14077879139',
  areaLine: 'Apopka, FL 32703 and 32712',
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const SERVICES = [
  { name: 'AC Leak Water Damage', href: '/ac-leak-water-damage' },
  { name: 'Emergency Water Extraction', href: '/emergency-water-extraction' },
  { name: 'Burst Pipe Water Damage', href: '/burst-pipe-water-damage' },
  { name: 'Slab Leak Water Damage', href: '/slab-leak-water-damage' },
  { name: 'Ceiling Water Damage Repair', href: '/ceiling-water-damage-repair' },
  { name: 'Flood Damage Cleanup', href: '/flood-damage-cleanup' },
  { name: 'Sewage Backup Cleanup', href: '/sewage-backup-cleanup' },
  { name: 'Mold Remediation', href: '/mold-remediation' },
  { name: 'Structural Drying', href: '/structural-drying' },
  { name: 'Mobile Home Water Damage', href: '/mobile-home-water-damage' },
  { name: 'Commercial Water Damage', href: '/commercial-water-damage' },
];

export const GUIDES = [
  { name: 'Who Pays for Water Damage in Florida', href: '/resources/who-pays-for-water-damage-florida' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
];

const businessId = `${SITE.domain}/#business`;
const websiteId = `${SITE.domain}/#website`;

export function businessSchema() {
  return {
    '@type': 'HomeAndConstructionBusiness',
    additionalType: 'https://schema.org/ProfessionalService',
    '@id': businessId,
    name: SITE.brand,
    url: `${SITE.domain}/`,
    telephone: '+1-407-787-9139',
    logo: `${SITE.domain}/favicon.svg`,
    image: `${SITE.domain}/images/hero-water-damage-restoration-apopka.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Apopka',
      addressRegion: 'FL',
      postalCode: ['32703', '32712'],
      addressCountry: 'US',
    },
    areaServed: ['Apopka, FL 32703', 'Apopka, FL 32712'],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-407-787-9139',
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: 'English',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Water Damage Services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          url: `${SITE.domain}${s.href}`,
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${SITE.domain}/`,
    name: SITE.brand,
    inLanguage: 'en-US',
    publisher: { '@id': businessId },
  };
}

export function webPageSchema({ canonical, title, description, image, type = 'WebPage' }) {
  return {
    '@type': type,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': websiteId },
    about: { '@id': businessId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE.domain}${image}`,
    },
  };
}

export function serviceSchema({ canonical, name, description }) {
  return {
    '@type': 'Service',
    '@id': `${canonical}#service`,
    name,
    description,
    url: canonical,
    serviceType: name,
    provider: { '@id': businessId },
    areaServed: ['Apopka, FL 32703', 'Apopka, FL 32712'],
  };
}

// FAQ schema is generated from the exact same array that renders visibly.
export function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

// HowTo schema is generated from the exact same step array that renders visibly.
// Each step: { lead?, text } where visible text = lead + text (lead keeps its
// paste punctuation, e.g. "Shut down:"). Schema text equals visible text exactly.
export function howToSchema(name, steps) {
  return {
    '@type': 'HowTo',
    name,
    step: steps.map((s, i) => {
      const visible = s.lead ? `${s.lead} ${s.text}` : s.text;
      const stepName = s.lead
        ? s.lead.replace(/[:.]\s*$/, '')
        : visible.split(/[,.]/)[0];
      return {
        '@type': 'HowToStep',
        position: i + 1,
        name: stepName,
        text: visible,
      };
    }),
  };
}

export function graphSchema(nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

// Article for the claims guide. No invented dates or author.
export function articleSchema({ canonical, title, description, image }) {
  return {
    '@type': 'Article',
    '@id': `${canonical}#article`,
    headline: title,
    description,
    url: canonical,
    inLanguage: 'en-US',
    isPartOf: { '@id': websiteId },
    publisher: { '@id': businessId },
    image: `${SITE.domain}${image}`,
    mainEntityOfPage: { '@id': `${canonical}#webpage` },
  };
}
