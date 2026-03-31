# Unis Bracas Website - WordPress Conversion Notes

## Overview
This is a modern, multi-language website for Unis Bracas built with React, Tailwind CSS, and i18next for internationalization. Below are notes for converting this to WordPress.

## Brand Identity
- **Primary Color**: #e69c34 (Golden/Orange)
- **Secondary Color**: #d88a20 (Darker Golden)
- **Founded**: 2020
- **Headquarters**: Nairobi, Kenya

## Pages Structure
1. **Home** (`/`) - Hero section, stats, services, values, features, CTA
2. **About Us** (`/about`) - Mission, vision, company overview, timeline, shipping info
3. **Products** (`/products`) - Two sections: Exports and Imports with product cards
4. **Gallery** (`/gallery`) - Image grid with lightbox functionality
5. **Blog** (`/blog`) - Blog posts grid with categories
6. **FAQs** (`/faqs`) - Accordion-style FAQ sections
7. **Contact** (`/contact`) - Contact form with business information

## Global Components
- **Header**: Sticky navigation with language selector, mobile menu
- **Footer**: Company info, quick links, products, contact details, social media
- **Layout**: Consistent wrapper for all pages

## WordPress Conversion Recommendations

### Theme Structure
- Use a custom WordPress theme or a page builder like Elementor/Divi
- Convert React components to WordPress template parts
- Use ACF (Advanced Custom Fields) for flexible content management

### Header & Navigation
- Create custom WordPress menu in `header.php`
- Use WPML or Polylang plugin for multi-language support
- Implement sticky header with JavaScript

### Pages
- **Home**: Use WordPress Customizer or page builder for hero section
- **Products**: Create custom post type "Products" with categories (Exports/Imports)
- **Gallery**: Use WordPress media library with a lightbox plugin (e.g., FooBox, Easy FancyBox)
- **Blog**: Use default WordPress blog functionality
- **FAQs**: Use FAQ plugin (e.g., Quick and Easy FAQs) or ACF with accordion
- **Contact**: Use Contact Form 7 or WPForms

### Multi-Language Support
- Install WPML or Polylang plugin
- Translate all content into: English, Chinese (中文), Arabic (العربية), Spanish (Español)
- Add language switcher to header matching the current design

### Products for WooCommerce
When adding e-commerce functionality:
- Install WooCommerce plugin
- Create product categories: "Exports" and "Imports"
- Add all products with:
  - Product images
  - Detailed descriptions
  - Origin/market information
  - Custom fields for additional details
- Style WooCommerce pages to match the design using custom CSS

### Essential Plugins
1. **WPML/Polylang** - Multi-language support
2. **Contact Form 7/WPForms** - Contact forms
3. **WooCommerce** - E-commerce (when ready)
4. **Yoast SEO** - SEO optimization
5. **WP Rocket** - Caching for fast loading
6. **Smush** - Image optimization
7. **ACF Pro** - Custom fields
8. **Easy FancyBox** - Lightbox for gallery

### Design Implementation
- Enqueue Tailwind CSS or use the compiled CSS
- Use custom CSS for gradient buttons and golden theme
- Implement responsive design (mobile-first approach)
- Add smooth scroll behavior in theme's main JS file

### Contact Information
- **Phone**: +254 722 936335
- **Email**: info@unisbracas.com
- **Address**: Mogotio 16, Road, Westland, Nairobi, Kenya

### Color Scheme
```css
--primary-color: #e69c34;
--secondary-color: #d88a20;
--dark-bg: #1f2937;
--light-bg: #f9fafb;
```

### Fonts
- Use system fonts or Google Fonts for fast loading
- Font weights: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Performance Optimization
- Optimize all images (use WebP format)
- Implement lazy loading for images
- Minify CSS and JavaScript
- Use CDN for static assets
- Enable browser caching
- Implement gzip compression

### SEO Considerations
- Add meta descriptions for all pages
- Use proper heading hierarchy (H1, H2, H3)
- Add alt text to all images
- Create XML sitemap
- Implement schema markup for products and business information
- Add Open Graph tags for social sharing

### Social Media Integration
- Add social media links in footer
- Implement social sharing buttons on blog posts
- Consider Instagram feed integration for gallery

## Notes for Developer
- All components are modular and reusable
- The design is fully responsive
- Multi-language support is built-in with i18next
- Brand colors are consistently used throughout
- Images are from Unsplash (replace with actual product images)
- Forms currently show alerts (need backend integration)

## Future Enhancements
- Add Google Maps integration for contact page
- Implement actual newsletter subscription
- Add customer testimonials section
- Create case studies or success stories
- Add video content showcasing products and farms
- Implement live chat support
- Add blog post detail pages
- Create downloadable product catalogs (PDF)
