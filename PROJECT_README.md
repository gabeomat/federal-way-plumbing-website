# Federal Way Plumbing Experts - Next.js Website

A modern, SEO-optimized website for a local plumbing service business serving Federal Way and South King County, Washington.

## Features

- **Responsive Design**: Mobile-first design with Tailwind CSS
- **SEO Optimized**: Complete meta tags, structured data, and local SEO
- **Dynamic Content**: Markdown-based content management
- **Service Pages**: Individual pages for each plumbing service
- **Location Pages**: Geo-targeted pages for different service areas
- **Lead Generation**: Contact forms and prominent call-to-action buttons
- **Performance**: Optimized for PageSpeed scores ≥90

## Project Structure

```
plumbing-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with SEO and schema
│   │   ├── page.tsx           # Homepage
│   │   ├── contact/           # Contact page
│   │   ├── faq/              # FAQ page
│   │   ├── services/[slug]/   # Dynamic service pages
│   │   └── locations/[slug]/  # Dynamic location pages
│   ├── components/            # React components
│   │   ├── Header.tsx        # Navigation header
│   │   ├── Footer.tsx        # Site footer with emergency CTA
│   │   ├── Hero.tsx          # Homepage hero section
│   │   ├── FeatureList.tsx   # Services and locations showcase
│   │   ├── Testimonial.tsx   # Customer reviews and social proof
│   │   ├── FAQ.tsx           # Frequently asked questions
│   │   └── ContactForm.tsx   # Lead capture form
│   └── lib/
│       └── content.ts        # Markdown content loader
├── content/                   # Markdown content files
│   ├── services/             # Service page content
│   ├── locations/            # Location page content
│   └── templates/            # Content templates
└── public/                   # Static assets
```

## Content Management

Content is managed through Markdown files in the `/content` directory:

- **Services**: `/content/services/[slug].md`
- **Locations**: `/content/locations/[slug].md`
- **Templates**: `/content/templates/` for creating new content

Each content file includes frontmatter with SEO metadata and structured content.

## Key Components

### Header
- Responsive navigation
- Prominent phone number
- Mobile-friendly menu

### Hero
- Strong value proposition
- Trust indicators
- Emergency contact emphasis
- Call-to-action buttons

### FeatureList
- Service showcase with links
- Location coverage
- Trust guarantees

### Testimonial
- Local customer reviews
- Star ratings and social proof
- Review platform integration

### FAQ
- Common plumbing questions
- Expandable answers
- Emergency information

### ContactForm
- Multi-step lead capture
- Service and urgency selection
- Success handling
- Emergency contact prominence

## SEO Features

- **Local SEO**: Location-specific content and schema markup
- **Technical SEO**: Proper meta tags, canonical URLs, structured data
- **Content SEO**: Keyword-optimized content with natural language
- **Schema Markup**: LocalBusiness, Service, FAQ, and Review schemas
- **Performance**: Optimized images, code splitting, lazy loading

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

The site is optimized for deployment on Vercel:

1. Connect GitHub repository to Vercel
2. Set environment variables if needed
3. Deploy automatically on push to main branch

## Content Strategy

### Service Pages
- Problem/solution framing
- Local expertise emphasis
- Trust indicators and warranties
- Clear pricing information
- Related services linking

### Location Pages
- Area-specific challenges
- Local landmarks and knowledge
- Community connection
- Service area coverage

### Homepage
- Strong local positioning
- Emergency service prominence
- Social proof and credibility
- Clear service offerings

## Performance Optimization

- Next.js App Router for optimal performance
- Tailwind CSS for minimal bundle size
- Image optimization with Next.js Image component
- Static generation for service and location pages
- Minimal JavaScript for fast loading

## Local SEO Strategy

- Geo-targeted keywords throughout content
- Local business schema markup
- Service area pages for nearby cities
- Local review integration
- Google My Business alignment

## Conversion Optimization

- Prominent phone numbers throughout site
- Emergency service emphasis
- Trust indicators (licensing, insurance)
- Social proof (reviews, testimonials)
- Clear service explanations
- Local expertise demonstration

## Future Enhancements

- Blog/resource section
- Online booking system
- Live chat integration
- Review management system
- Multi-language support
- Advanced analytics tracking

## Support

For technical support or content updates, contact the development team or refer to the Next.js documentation at [nextjs.org](https://nextjs.org).