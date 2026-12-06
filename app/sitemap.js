export default function sitemap() {
  const base = 'https://toolvoid.com';

  // Update these dates when the corresponding page content changes.
  const routes = [
    { path: '', lastModified: '2026-11-24' },
    { path: '/about', lastModified: '2026-12-06' },
    { path: '/base64', lastModified: '2026-12-06' },
    { path: '/capsule-manager', lastModified: '2026-12-06' },
    { path: '/contact', lastModified: '2026-11-24' },
    { path: '/domain', lastModified: '2026-11-22' },
    { path: '/emi', lastModified: '2026-11-24' },
    { path: '/guides', lastModified: '2026-11-24' },
    { path: '/guides/emi-calculation', lastModified: '2026-11-24' },
    { path: '/guides/extra-emi-payment', lastModified: '2026-11-24' },
    { path: '/guides/interest-rate-emi-change', lastModified: '2026-11-24' },
    { path: '/guides/home-loan-tenure-15-20-25-years', lastModified: '2026-11-24' },
    { path: '/guides/photo-signature-size-rules', lastModified: '2026-11-24' },
    { path: '/guides/passport-photo-size-india', lastModified: '2026-11-24' },
    { path: '/hashtag', lastModified: '2026-12-06' },
    { path: '/imagegen', lastModified: '2026-12-06' },
    { path: '/indian-forms', lastModified: '2026-12-06' },
    { path: '/image-tools', lastModified: '2026-12-06' },
    { path: '/invoice', lastModified: '2026-12-06' },
    { path: '/json', lastModified: '2026-11-24' },
    { path: '/keyword', lastModified: '2026-12-06' },
    { path: '/loan', lastModified: '2026-12-06' },
    { path: '/one-brain', lastModified: '2026-12-06' },
    { path: '/passport', lastModified: '2026-12-06' },
    { path: '/password', lastModified: '2026-11-22' },
    { path: '/pdf', lastModified: '2026-12-06' },
    { path: '/privacy', lastModified: '2026-12-06' },
    { path: '/qr', lastModified: '2026-12-06' },
    { path: '/resume', lastModified: '2026-12-06' },
    { path: '/site-maker', lastModified: '2026-11-24' },
    { path: '/terms', lastModified: '2026-11-24' },
    { path: '/story', lastModified: '2026-12-06' },
    { path: '/tts', lastModified: '2026-12-06' },
    { path: '/unit', lastModified: '2026-12-06' },
    { path: '/word-counter', lastModified: '2026-12-06' },
  ];

  return routes.map(({ path, lastModified }) => ({
    url: `${base}${path}`,
    lastModified: new Date(`${lastModified}T00:00:00.000Z`),
  }));
}
