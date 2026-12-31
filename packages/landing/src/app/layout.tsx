import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('open-cv-theme');if(!t){t='open-cv-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/open.cv';
const BASE = process.env.NODE_ENV === 'production' ? '/open.cv' : '';
const LOGO =
  process.env.NODE_ENV === 'production' ? '/open.cv/logo.svg' : '/logo.svg';

const NAV_LINKS = [
  { label: 'Editor', href: '/editor/' },
  { label: 'Downloads', href: '/downloads/' },
  { label: 'Docs', href: '/docs/' },
];

const DESCRIPTION =
  'OpenCV — a Rust CLI and browser editor that render YAML/JSON resumes to Markdown, HTML and PDF.';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'OpenCV',
      url: 'https://hieudoanm.github.io/open.cv/',
      description: DESCRIPTION,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'OpenCV',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      description: DESCRIPTION,
      url: 'https://hieudoanm.github.io/open.cv/',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/open.cv/'),
  title: {
    default: 'OpenCV — Resume toolkit',
    template: '%s — OpenCV',
  },
  description: DESCRIPTION,
  keywords: ['resume', 'CV', 'YAML', 'Rust', 'PDF', 'CLI'],
  authors: [{ name: 'Hieu Doan', url: 'https://hieudoanm.github.io' }],
  category: 'developer tools',
  openGraph: {
    siteName: 'OpenCV',
    type: 'website',
    title: 'OpenCV — Resume toolkit',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/open.cv/',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html
    lang="en"
    data-theme="open-cv-light"
    suppressHydrationWarning
    className={`scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
    <body className="bg-base-100 text-base-content m-0 leading-relaxed">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <Navbar
        name="OpenCV"
        logoSrc={LOGO}
        links={NAV_LINKS}
        githubUrl={GITHUB}
      />
      {children}
      <Footer
        name="OpenCV"
        tagline="Resume toolkit · MIT licensed"
        githubUrl={GITHUB}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
    </body>
  </html>
);

export default RootLayout;
