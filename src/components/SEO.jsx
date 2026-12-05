import { useEffect } from 'react';

const SEO_CONFIG = {
  '/': {
    title: 'Dr. S.T. Pushpa | Paediatrician in Bangalore',
    description: 'Book appointments with Dr. S.T. Pushpa at Kidz Clinic in Bangalore for expert, compassionate pediatric care.',
  },
  '/about': {
    title: 'About Dr. S.T. Pushpa | Kidz Clinic Bangalore',
    description: 'Meet Dr. S.T. Pushpa and learn about her experience providing trusted pediatric care at Kidz Clinic in Bangalore.',
  },
  '/services': {
    title: 'Pediatric Services | Kidz Clinic Bangalore',
    description: 'Explore vaccination, newborn care, growth monitoring, nutrition, allergy, and other pediatric services at Kidz Clinic.',
  },
  '/blog': {
    title: 'Pediatric Health Blog | Dr. S.T. Pushpa',
    description: 'Read practical pediatric health advice and updates from Dr. S.T. Pushpa and Kidz Clinic in Bangalore.',
  },
  '/contact': {
    title: 'Contact Kidz Clinic | Pediatrician in Bangalore',
    description: 'Contact Kidz Clinic, view clinic details and address, and book an appointment with Dr. S.T. Pushpa in Bangalore.',
  },
};

function setMeta(selector, attribute, key, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, key);
  element.setAttribute('content', value);
}

export default function SEO({ pathname }) {
  useEffect(() => {
    const config = SEO_CONFIG[pathname] || SEO_CONFIG['/'];
    const url = `https://drstpushpa.com${pathname === '/' ? '/' : pathname}`;

    document.title = config.title;

    setMeta('meta[name="description"]', 'name', 'description', config.description);
    setMeta('meta[name="robots"]', 'name', 'robots', 'index, follow');
    setMeta('meta[property="og:title"]', 'property', 'og:title', config.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [pathname]);

  return null;
}
