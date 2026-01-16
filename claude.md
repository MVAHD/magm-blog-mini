# Claude.md - Astro Blog Project Guidelines

## Project Overview

This is a production-ready blog built with **Astro 5.x**, featuring a clean UX/UI design, TypeScript, Tailwind CSS, and content collections for blog posts. The blog prioritizes performance, accessibility, and SEO.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Astro 5.x | Static site generator |
| TypeScript | Type safety |
| Tailwind CSS 4.x | Styling |
| MDX | Enhanced markdown |
| Content Collections | Blog post management |

---

## Project Structure

```
src/
├── components/
│   ├── ui/           # Button, Card, Tag, ThemeToggle
│   ├── layout/       # Header, Footer, Navigation
│   ├── blog/         # PostCard, PostHeader, TOC
│   └── seo/          # SEO, JsonLd components
├── layouts/
│   ├── BaseLayout.astro
│   ├── BlogLayout.astro
│   └── PageLayout.astro
├── pages/
│   ├── index.astro
│   ├── blog/
│   ├── tags/
│   └── about.astro
├── content/
│   ├── blog/         # .md/.mdx posts
│   └── config.ts
├── styles/
│   └── global.css
├── utils/            # Helper functions
└── data/
    └── site.ts       # Site config
```

---

## Code Conventions

### Astro Components
- Use `.astro` extension for all Astro components
- Props interface at top of frontmatter:
```astro
---
interface Props {
  title: string;
  description?: string;
}
const { title, description } = Astro.props;
---
```
- Keep components focused and single-purpose
- Use slots for composable layouts

### TypeScript
- Strict mode enabled
- Explicit return types on utility functions
- Use `type` for object shapes, `interface` for extendable contracts
- Avoid `any` - use `unknown` and narrow types

### Styling (Tailwind)
- Mobile-first approach (no prefix = mobile, `md:` = tablet, `lg:` = desktop)
- Use design tokens via CSS variables for colors
- Prefer utility classes over custom CSS
- Group utilities logically: layout → spacing → typography → colors → effects
```astro
<div class="flex flex-col gap-4 p-6 text-lg text-gray-900 dark:text-gray-100 rounded-lg shadow-sm">
```

### File Naming
- Components: `PascalCase.astro` (e.g., `PostCard.astro`)
- Utilities: `kebab-case.ts` (e.g., `reading-time.ts`)
- Pages: `kebab-case.astro` (e.g., `about.astro`)
- Content: `kebab-case.md` (e.g., `my-first-post.md`)

---

## Component Guidelines

### Creating New Components
1. Place in appropriate subdirectory (`ui/`, `layout/`, `blog/`)
2. Define Props interface
3. Add JSDoc comment describing purpose
4. Include accessibility attributes (aria-*, role)
5. Support dark mode with `dark:` variants

### Component Template
```astro
---
/**
 * ComponentName - Brief description of what it does
 */
interface Props {
  /** Description of prop */
  propName: string;
  /** Optional prop with default */
  optional?: boolean;
}

const { propName, optional = false } = Astro.props;
---

<div class="component-class">
  <slot />
</div>

<style>
  /* Only if Tailwind can't handle it */
</style>
```

---

## Content Collections

### Blog Post Frontmatter
```yaml
---
title: "Post Title"
description: "Brief description for SEO and previews"
pubDate: 2024-01-15
updatedDate: 2024-01-20  # optional
heroImage: "/images/hero.jpg"  # optional
tags: ["astro", "web-dev"]
draft: false
author: "Author Name"
---
```

### Adding New Posts
1. Create `.md` or `.mdx` file in `src/content/blog/`
2. Use kebab-case filename (becomes URL slug)
3. Include all required frontmatter fields
4. Images go in `public/images/blog/`

---

## Styling Guidelines

### Color Usage
```css
/* Use semantic color variables */
--color-text-primary
--color-text-secondary
--color-bg-primary
--color-bg-secondary
--color-accent
--color-border
```

### Dark Mode
- Always include dark mode variants
- Use `dark:` prefix in Tailwind classes
- Test both modes when making changes

### Responsive Design
- Mobile-first: start with base styles
- Breakpoints: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`
- Test on real devices when possible

---

## Performance Rules

### Images
- Use `astro:assets` for optimization
- Always include `width` and `height` attributes
- Use `loading="lazy"` for below-fold images
- Prefer WebP/AVIF formats

### Fonts
- Use `@fontsource` for self-hosted fonts
- Subset fonts to used characters
- Preload critical fonts
- Use `font-display: swap`

### JavaScript
- Astro islands: only hydrate when necessary
- Use `client:visible` for below-fold interactivity
- Prefer `client:idle` over `client:load`
- Keep client-side JS minimal

---

## SEO Checklist

For every page ensure:
- [ ] Unique `<title>` (50-60 chars)
- [ ] Meta description (150-160 chars)
- [ ] Open Graph tags (og:title, og:description, og:image)
- [ ] Twitter card tags
- [ ] Canonical URL
- [ ] Semantic heading hierarchy (single h1)
- [ ] Alt text on all images

---

## Accessibility Standards

### Required Practices
- Semantic HTML elements (`<nav>`, `<main>`, `<article>`, `<aside>`)
- Logical heading order (h1 → h2 → h3)
- ARIA labels on interactive elements
- Focus visible styles
- Color contrast 4.5:1 minimum
- Keyboard navigable

### Testing
- Run Lighthouse accessibility audit
- Test with keyboard only
- Test with screen reader
- Check with reduced motion preference

---

## Testing Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Type checking
npx astro check

# Lint (if configured)
npm run lint
```

---

## Common Tasks

### Add a New Page
1. Create `.astro` file in `src/pages/`
2. Import and use `BaseLayout` or appropriate layout
3. Add SEO component with meta tags
4. Add to navigation if needed

### Add a New Component
1. Create in appropriate `src/components/` subdirectory
2. Follow component template structure
3. Export from index file if using barrel exports
4. Document props with JSDoc

### Modify Styles
1. Prefer Tailwind utilities
2. For complex styles, add to `global.css`
3. Use CSS variables for theme values
4. Test dark mode

### Add Blog Post
1. Create `.md` file in `src/content/blog/`
2. Add required frontmatter
3. Write content in markdown
4. Add images to `public/images/blog/`

---

## Deployment

### Build Command
```bash
npm run build
```

### Output Directory
```
dist/
```

### Environment Variables
```env
PUBLIC_SITE_URL=https://yourdomain.com
# Add any other public env vars with PUBLIC_ prefix
```

---

## Do's and Don'ts

### Do
- Keep components small and focused
- Use TypeScript strictly
- Test both light and dark modes
- Optimize images before adding
- Write descriptive alt text
- Use semantic HTML
- Support keyboard navigation

### Don't
- Use `any` type
- Skip alt text on images
- Forget dark mode styles
- Use px units (use rem/Tailwind)
- Over-engineer components
- Add unnecessary client-side JS
- Ignore accessibility warnings

---

## Resources

- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [MDX Docs](https://mdxjs.com)
- [Web.dev Performance](https://web.dev/performance)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
