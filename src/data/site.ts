export const SITE = {
  title: 'Astro Blog',
  description: 'A modern blog built with Astro, featuring clean design and excellent performance.',
  url: 'https://example.com',
  author: 'Your Name',
  postsPerPage: 6,
  socialLinks: {
    twitter: 'https://twitter.com/yourusername',
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
  },
  navigation: [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Tags', href: '/tags' },
    { name: 'About', href: '/about' },
  ],
} as const;

export type SiteConfig = typeof SITE;
