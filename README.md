# Unis Bracas Website

A professional, responsive website for Unis Bracas - Premium Agricultural Import & Export company.

## Features

- **Multi-language Support**: English, Chinese (中文), and Arabic (العربية)
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **Fast Performance**: Optimized images and smooth animations
- **SEO-Friendly**: Clean structure ready for WordPress conversion

## Pages

1. **Home** - Hero section, company overview, import/export showcase
2. **About Us** - Company information, mission, vision, values
3. **Products** - Comprehensive product catalog (exports & imports)
4. **Gallery** - Beautiful masonry grid showcasing products
5. **Blog** - Latest news and insights
6. **FAQs** - Frequently asked questions
7. **Contact** - Contact form and company information

## Brand Colors

- Primary: `#e69c34` (Golden/Orange)
- Secondary: White, Gray tones

## Technology Stack

- React 18.3.1
- TypeScript
- Tailwind CSS v4
- React Router v7
- Font Awesome Icons
- i18next (internationalization)
- React Responsive Masonry

## WordPress Conversion Notes

### Component Structure
- **Header** (`/src/app/components/Header.tsx`) - Can be converted to WordPress header.php
- **Footer** (`/src/app/components/Footer.tsx`) - Can be converted to WordPress footer.php
- **Pages** (`/src/app/pages/`) - Each page can be converted to WordPress page templates

### Global Sections
Consistent sections across all pages:
- Header with navigation and language switcher
- Footer with contact info and social links
- CTA (Call-to-action) sections

### Products Page
Ready for WooCommerce integration:
- Product cards with images
- Category filtering (Exports/Imports)
- "Place Order" buttons
- Product details and specifications

### Recommended WordPress Structure
```
wp-content/
├── themes/
│   └── unisbracas/
│       ├── header.php (from Header.tsx)
│       ├── footer.php (from Footer.tsx)
│       ├── page-home.php (from Home.tsx)
│       ├── page-about.php (from About.tsx)
│       ├── page-products.php (from Products.tsx)
│       ├── page-gallery.php (from Gallery.tsx)
│       ├── page-blog.php (from Blog.tsx)
│       ├── page-faqs.php (from FAQs.tsx)
│       ├── page-contact.php (from Contact.tsx)
│       └── style.css (convert from Tailwind classes)
```

### WooCommerce Integration
The Products page is designed to easily integrate with WooCommerce:
- Product categories: Exports, Imports
- Product attributes: Markets, Origin, Details
- Product images from Unsplash (replace with actual product photos)

### Internationalization
Currently supports:
- English (en)
- Chinese (zh)
- Arabic (ar)

For WordPress, use WPML or Polylang plugin to maintain the multi-language functionality.

## Contact Information

- **Phone**: +254 722 936335
- **Email**: info@unisbracas.com
- **Address**: Mogotio 16, Road, Westland, Nairobi, Kenya

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Notes

- All images are currently from Unsplash - replace with actual product photos
- Contact form currently shows alert - integrate with WordPress contact form plugin
- Social media links need to be updated with actual URLs
- Google Maps embed needs to be verified with actual coordinates
