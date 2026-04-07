// schema.js — VIM Marketing
// Schema markup inyectado dinámicamente para evitar conflictos con el HTML

var schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://vimmarketing.com.mx/#business",
      "name": "VIM Marketing",
      "description": "Agencia de marketing digital en León, Guanajuato especializada en publicidad en redes sociales, Google Ads, Meta Ads, TikTok Ads, desarrollo web, tiendas en línea y branding.",
      "url": "https://vimmarketing.com.mx",
      "logo": "https://vimmarketing.com.mx/img/logo-vim.webp",
      "telephone": "+524761273020",
      "email": "contacto@vimmarketing.com.mx",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "León",
        "addressRegion": "Guanajuato",
        "addressCountry": "MX"
      },
      "areaServed": [
        { "@type": "City", "name": "León" },
        { "@type": "City", "name": "San Francisco del Rincón" },
        { "@type": "City", "name": "Purísima del Rincón" }
      ],
      "sameAs": [
        "https://facebook.com/vimmarketing",
        "https://instagram.com/vim.marketing"
      ],
      "priceRange": "$$"
    },
    {
      "@type": "WebSite",
      "@id": "https://vimmarketing.com.mx/#website",
      "url": "https://vimmarketing.com.mx",
      "name": "VIM Marketing",
      "description": "Agencia de Marketing Digital en León, Guanajuato",
      "inLanguage": ["es-MX", "en-US"]
    }
  ]
};

var el = document.createElement('script');
el.type = 'application/ld+json';
el.textContent = JSON.stringify(schema);
document.head.appendChild(el);