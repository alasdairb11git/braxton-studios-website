const express = require('express');
const router = express.Router();

const defaults = {
  contactEmail: process.env.CONTACT_EMAIL || 'info@braxtonstudios.com',
  year: new Date().getFullYear()
};

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Braxton Studios',
  description: 'Specialist YouTube production company based in Scotland. Cinematic production paired with data-driven strategy.',
  foundingDate: '2026',
  founder: {
    '@type': 'Person',
    name: 'Alasdair Braxton'
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'GB',
    addressRegion: 'Scotland'
  },
  sameAs: [
    'https://www.youtube.com/@braxtonstudiosofficial',
    'https://www.instagram.com/braxtonstudios/',
    'https://www.linkedin.com/company/braxtonstudios'
  ]
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Braxton Studios',
  url: 'https://braxtonstudios.com',
  publisher: {
    '@type': 'Organization',
    name: 'Braxton Studios',
    logo: {
      '@type': 'ImageObject',
      url: 'https://braxtonstudios.com/images/BS_transparent_2026.png'
    }
  }
};

const siteNavigationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'SiteNavigationElement',
      position: 1,
      name: 'Showcases',
      description: 'Campaigns, brand studies, and creative direction by Braxton Studios.',
      url: 'https://braxtonstudios.com/showcases'
    },
    {
      '@type': 'SiteNavigationElement',
      position: 2,
      name: 'Films',
      description: 'Short films, feature films, and cinematic storytelling by Braxton Studios.',
      url: 'https://braxtonstudios.com/films'
    },
    {
      '@type': 'SiteNavigationElement',
      position: 3,
      name: 'Products',
      description: 'YouTube audit templates, LUT packs, and tools built from real production experience.',
      url: 'https://braxtonstudios.com/products'
    },
    {
      '@type': 'SiteNavigationElement',
      position: 4,
      name: 'Stories',
      description: 'The latest news and stories from Braxton Studios.',
      url: 'https://braxtonstudios.com/stories'
    },
    {
      '@type': 'SiteNavigationElement',
      position: 5,
      name: 'Contact',
      description: 'Get in touch with Braxton Studios.',
      url: 'https://braxtonstudios.com/contact'
    }
  ]
};

const faqs = [
  {
    q: 'What services does Braxton Studios offer?',
    a: "Braxton Studios is a digital entertainment studio, producing end-to-end YouTube content, brand and business campaigns, original short films, podcasts, and short-form content for TikTok and Instagram. Strategy, filming, editing, and delivery are all handled in-house."
  },
  {
    q: 'Who do you work with?',
    a: "Creators, brands, and businesses who want cinematic content backed by real strategy, whether that's a YouTube channel, a brand campaign, or an original production. That includes launching a new channel, scaling an existing one, or producing a one-off campaign."
  },
  {
    q: 'Where are you based?',
    a: "In Scotland, with most production work taking place across Glasgow, Ayrshire, and the surrounding areas. Projects are welcome from across the UK and beyond."
  },
  {
    q: 'Do you offer YouTube strategy as a standalone service?',
    a: 'Yes. Data-driven YouTube strategy consultations covering content planning, audience growth, SEO optimisation, and algorithm-friendly formatting are available even if you have your own production team.'
  },
  {
    q: 'What kind of results can I expect?',
    a: "Results vary depending on the project, but campaigns so far have generated over 2 million organic YouTube views, 700K+ TikTok views, and 500+ leads for clients. The focus is on content that drives real, measurable engagement."
  },
  {
    q: 'Do you produce short films and original content?',
    a: "Absolutely. Original productions, like The Flatwarming and the upcoming Tedrad, showcase the same cinematic quality brought to client work."
  },
  {
    q: 'How do I get started?',
    a: `Drop us a message through the <a href="/contact" class="legal-link">contact form</a> or email <a href="mailto:${defaults.contactEmail}" class="legal-link">${defaults.contactEmail}</a>. Tell us a bit about your project and you'll get a reply.`
  },
  {
    q: 'How much does a project cost?',
    a: "Every project is different, so pricing is based on scope, deliverables, and timeline. Get in touch for a proposal that works for your budget."
  },
  {
    q: 'Can I join the Braxton Studios crew?',
    a: `Always open to hearing from talented filmmakers, editors, and creatives. Send your reel and a bit about yourself to <a href="mailto:${defaults.contactEmail}" class="legal-link">${defaults.contactEmail}</a> to be kept on file for future projects.`
  }
];

function breadcrumb(name, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://braxtonstudios.com/' },
      { '@type': 'ListItem', position: 2, name: name, item: 'https://braxtonstudios.com' + path }
    ]
  };
}

// All stories sorted by date (newest first): homepage shows the 3 most recent
const allStories = [
  {
    href: '/stories/sky-kings-trust',
    img: '/images/sky-kings-trust-room-graded.jpg',
    alt: 'Attendees at the Sky and The King\'s Trust programme in Glasgow',
    category: 'Events',
    title: "Filming Sky and The King's Trust's New Programme for Young People in News and Sport",
    date: '3 December 2026',
    sortDate: new Date('2026-12-03')
  },
  {
    href: '/stories/ls-productions',
    img: '/images/edinburgh.jpg',
    alt: 'Braxton Studios Named a Trusted LS Productions Supplier',
    category: 'Business',
    title: "Braxton Studios Named a Trusted LS Productions Supplier",
    date: '25 September 2026',
    sortDate: new Date('2026-09-25')
  },
  {
    href: '/stories/cannes-2026',
    img: '/images/Cannes Hero Boats.JPG',
    alt: 'Braxton Studios at Cannes Lions 2026',
    category: 'Business',
    title: "Unpacking Cannes Lions 2026: Braxton Studios Debrief",
    date: '26 June 2026',
    sortDate: new Date('2026-06-26')
  },
  {
    href: '/stories/techscaler',
    img: '/images/Glasgow night xmas markets-3.jpeg',
    alt: 'Braxton Studios Enters Techscaler',
    category: 'Business',
    title: "Braxton Studios Enters Techscaler's Early Stage Programme",
    date: '27 March 2026',
    sortDate: new Date('2026-03-27')
  },
  // Hidden for now: King's Trust story (route kept for preview, noindex)
  // {
  //   href: '/stories/kings-trust',
  //   img: '/images/arran_bs_mobile.jpg',
  //   alt: "Braxton Studios x The King's Trust",
  //   category: 'Business',
  //   title: "The Latest from Braxton Studios: A New Chapter with The King's Trust",
  //   date: '10 March 2026',
  //   sortDate: new Date('2026-03-10')
  // },
  {
    href: '/stories/shiny-list',
    img: '/images/kenmore-6-2.jpg',
    alt: 'Two Hearts: Shiny List Award',
    imgClass: 'story-img-twohearts',
    category: 'Films',
    title: "Alasdair Braxton's 'Two Hearts' Secures Shiny List Award",
    date: '1 March 2026',
    sortDate: new Date('2026-03-01')
  },
  {
    href: '/stories/flatwarming-screening',
    img: '/images/flatwarming-18.jpg',
    alt: "The Flatwarming: Beautiful Sunday's Film Club",
    category: 'Films',
    title: "'The Flatwarming' Lands Screening at Beautiful Sunday's Film Club",
    date: 'September 2025',
    sortDate: new Date('2025-09-01')
  }
].sort((a, b) => b.sortDate - a.sortDate);

router.get('/', (req, res) => {
  res.render('index', {
    ...defaults,
    canonicalPath: '/',
    pageTitle: 'Braxton Studios: Scotland\'s Digital Entertainment Studio',
    pageDescription: 'Braxton Studios is a specialist YouTube production company based in Scotland. Cinematic production paired with data-driven strategy for creators, brands, and businesses.',
    ogImage: '/images/favicon.jpg',
    schemas: [businessSchema, websiteSchema, siteNavigationSchema],
    stories: allStories.slice(0, 3)
  });
});

// Old /campaigns URLs now live under /showcases; keep them working with permanent redirects
router.get('/campaigns', (req, res) => res.redirect(301, '/showcases'));
router.get('/campaigns/archerfield-showcase', (req, res) => res.redirect(301, '/showcases/archerfield'));
router.get('/campaigns/:slug', (req, res) => res.redirect(301, '/showcases/' + encodeURIComponent(req.params.slug)));

router.get('/showcases', (req, res) => {
  res.render('showcases', {
    ...defaults,
    canonicalPath: '/showcases',
    pageTitle: 'Showcases: Braxton Studios',
    pageDescription: 'Selected work by Braxton Studios. Campaigns, brand studies, and creative direction.',
    ogImage: '/images/bba-podcast.jpg',
    schema: breadcrumb('Showcases', '/showcases')
  });
});

router.get('/films', (req, res) => {
  res.render('films', {
    ...defaults,
    canonicalPath: '/films',
    pageTitle: 'Films: Braxton Studios',
    pageDescription: 'Films by Braxton Studios. Short films, feature films, and cinematic storytelling.',
    ogImage: '/images/the-flatwarming.jpg',
    schema: breadcrumb('Films', '/films')
  });
});

router.get('/stories', (req, res) => {
  res.render('stories', {
    ...defaults,
    canonicalPath: '/stories',
    pageTitle: 'Stories: Braxton Studios',
    pageDescription: 'The latest news and stories from Braxton Studios.',
    ogImage: '/images/arran_bs_mobile.jpg',
    schema: breadcrumb('Stories', '/stories')
  });
});

router.get('/services', (req, res) => {
  res.render('services', {
    ...defaults,
    canonicalPath: '/services',
    pageTitle: 'Services: Braxton Studios',
    pageDescription: 'Video production and YouTube strategy services from Braxton Studios. Cinema-grade production paired with data-driven channel growth across three flexible tiers.',
    ogImage: '/images/favicon.jpg',
    schema: breadcrumb('Services', '/services'),
    noindex: true
  });
});

router.get('/showcases/building-brand-advocacy', (req, res) => {
  res.render('case-study-bba', {
    ...defaults,
    canonicalPath: '/showcases/building-brand-advocacy',
    pageTitle: 'Building Brand Advocacy: Braxton Studios',
    pageDescription: 'Braxton Studios edited 3 long-form episodes of the Building Brand Advocacy podcast for Archive House Agency and cut short-form clips from them.',
    ogImage: '/images/bba-podcast.jpg'
  });
});

router.get('/showcases/adum', (req, res) => {
  res.render('case-study-adum', {
    ...defaults,
    canonicalPath: '/showcases/adum',
    pageTitle: 'Adum: Braxton Studios',
    pageDescription: 'Braxton Studios handled production and cinematography of short-form content for London-based artist Adum. 1.2M+ views across TikTok, Instagram and YouTube, including 700K+ on TikTok.',
    ogImage: '/images/adum.jpg'
  });
});

router.get('/showcases/archerfield', (req, res) => {
  res.render('case-study-archerfield', {
    ...defaults,
    canonicalPath: '/showcases/archerfield',
    pageTitle: 'Archerfield: Braxton Studios',
    pageDescription: 'A paid trial for Archerfield: short-form reels across the estate, with creative direction, cinematography and editing by Braxton Studios.',
    ogImage: '/images/archerfield clean up.jpeg'
  });
});

router.get('/showcases/google-gemini', (req, res) => {
  res.render('case-study-google-gemini', {
    ...defaults,
    canonicalPath: '/showcases/google-gemini',
    pageTitle: 'Google Gemini: Braxton Studios',
    pageDescription: 'A sponsored creator video for Google Gemini, made through the YouTube Creator Partnerships Open Call and filmed at the University of Stirling.',
    ogImage: '/images/web/gemini-banner.webp'
  });
});

router.get('/about', (req, res) => {
  res.render('about', {
    ...defaults,
    canonicalPath: '/about',
    pageTitle: 'About Us | Braxton Studios',
    pageDescription: 'Braxton Studios is a digital entertainment studio based in Scotland, founded by Alasdair Braxton.',
    ogImage: '/images/scotland-header.jpg'
  });
});

// Hidden for now: founder page (route kept for preview, noindex)
router.get('/about/alasdair-braxton', (req, res) => {
  res.render('founder-ab', {
    ...defaults,
    canonicalPath: '/about/alasdair-braxton',
    pageTitle: 'Alasdair Braxton: Founder, Braxton Studios',
    pageDescription: 'Alasdair Braxton is the founder of Braxton Studios, a filmmaker and producer building a creator-led media network from Scotland.',
    ogImage: '/images/ab-easdale.jpg',
    noindex: true
  });
});

router.get('/films/tedrad', (req, res) => {
  res.render('crew-call-tedrad', {
    ...defaults,
    canonicalPath: '/films/tedrad',
    pageTitle: 'Tedrad, In Development: Braxton Studios',
    pageDescription: 'Tedrad is a short film in development by Braxton Studios, filming in Ayrshire and Glasgow, April to May 2026.',
    ogImage: '/images/favicon.jpg'
  });
});

router.get('/films/the-flatwarming', (req, res) => {
  res.render('the-flatwarming', {
    ...defaults,
    canonicalPath: '/films/the-flatwarming',
    pageTitle: 'The Flatwarming: Braxton Studios',
    pageDescription: 'The Flatwarming is a 13-minute short film created by Stephanie Elizabeth and produced by Braxton Studios. Shot on location in Cambuslang, Glasgow.',
    ogImage: '/images/the-flatwarming.jpg'
  });
});

router.get('/products', (req, res) => {
  res.render('products', {
    ...defaults,
    canonicalPath: '/products',
    pageTitle: 'Products: Braxton Studios',
    pageDescription: 'Tools and resources built from real production experience. YouTube audit templates, LUT packs, and more from Braxton Studios.',
    ogImage: '/images/favicon.jpg',
    schema: breadcrumb('Products', '/products')
  });
});

router.get('/youtube-audit', (req, res) => {
  res.render('youtube-audit', {
    ...defaults,
    canonicalPath: '/youtube-audit',
    pageTitle: 'YouTube Channel Audit: Braxton Studios',
    pageDescription: 'The Braxton Studios YouTube Channel Audit Template. A complete 8-section framework with 60+ checkpoints, score system, and 30/60/90 day action plan. Built by a studio with 2M+ organic views. £29.',
    ogImage: '/images/YT_Template_Cover.jpg'
  });
});

router.get('/luts', (req, res) => {
  res.render('luts', {
    ...defaults,
    canonicalPath: '/luts',
    pageTitle: 'iPhone Field Kit: Braxton Studios',
    pageDescription: 'Five cinematic LUTs (.cube) built for a flat, log-style starting point. Works on iPhone photos in DaVinci Resolve 21+ and Photomator, built with Apple Log footage in mind too. Preview build from Braxton Studios.',
    ogImage: '/images/field-kit-cover-wide.jpg'
  });
});

router.get('/the-transfer', (req, res) => {
  res.render('the-transfer', {
    ...defaults,
    pageTitle: 'The Transfer: Braxton Studios',
    pageDescription: 'The Transfer. A private partnership document by Braxton Studios.',
    ogImage: '/images/favicon.jpg',
    authorized: false,
    error: null
  });
});

router.post('/the-transfer', (req, res) => {
  const { password } = req.body;
  const correct = password === (process.env.TRANSFER_PASSWORD || 'transfer2026');
  res.render('the-transfer', {
    ...defaults,
    pageTitle: 'The Transfer: Braxton Studios',
    pageDescription: 'The Transfer. A private partnership document by Braxton Studios.',
    ogImage: '/images/favicon.jpg',
    authorized: correct,
    error: correct ? null : 'Incorrect access code. Please try again.'
  });
});

router.get('/projects/wings-of-the-fallen', (req, res) => {
  res.render('wings-of-the-fallen', {
    ...defaults,
    canonicalPath: '/projects/wings-of-the-fallen',
    pageTitle: 'Wings of the Fallen: Braxton Studios',
    pageDescription: 'Wings of the Fallen. A short film written by Alasdair Braxton. Private project page for investors.',
    ogImage: '/images/favicon.jpg',
    noindex: true
  });
});

router.get('/projects/ripples-of-easdale', (req, res) => {
  res.render('ripples-of-easdale', {
    ...defaults,
    canonicalPath: '/projects/ripples-of-easdale',
    pageTitle: 'Ripples of Easdale: Braxton Studios',
    pageDescription: 'Ripples of Easdale. A feature film in development by Braxton Studios. Private project page for investors.',
    ogImage: '/images/favicon.jpg',
    noindex: true
  });
});

router.get('/stories/cannes-2026', (req, res) => {
  res.render('story-cannes-2026', {
    ...defaults,
    canonicalPath: '/stories/cannes-2026',
    ogType: 'article',
    pageTitle: 'Unpacking Cannes Lions 2026: Braxton Studios Debrief',
    pageDescription: 'Braxton Studios received official media accreditation for Cannes Lions International Festival of Creativity 2026, streaming the festival live from Scotland and sharing key industry takeaways on AI, creativity, and brand strategy.',
    ogImage: '/images/Cannes Hero Boats.JPG',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: 'Unpacking Cannes Lions 2026: Braxton Studios Debrief',
      description: 'Braxton Studios received official media accreditation for Cannes Lions International Festival of Creativity 2026, streaming the festival live from Scotland and sharing key industry takeaways on AI, creativity, and brand strategy.',
      datePublished: '2026-06-26T00:00:00+00:00',
      dateModified: '2026-06-26T00:00:00+00:00',
      author: { '@type': 'Organization', name: 'Braxton Studios', url: 'https://braxtonstudios.com' },
      publisher: { '@type': 'Organization', name: 'Braxton Studios', logo: { '@type': 'ImageObject', url: 'https://braxtonstudios.com/images/BS_transparent_2026.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://braxtonstudios.com/stories/cannes-2026' },
      image: 'https://braxtonstudios.com/images/Cannes Hero Boats.JPG'
    }
  });
});

router.get('/stories/kings-trust', (req, res) => {
  res.render('story-kings-trust', {
    ...defaults,
    canonicalPath: '/stories/kings-trust',
    ogType: 'article',
    pageTitle: 'A New Chapter with The King\'s Trust: Braxton Studios',
    pageDescription: 'Braxton Studios is proud to be in development with the King\'s Trust, scaling operations and supporting established clients and partners in 2026.',
    ogImage: '/images/arran_bs_mobile.jpg',
    noindex: true,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: 'The Latest from Braxton Studios: A New Chapter with The King\'s Trust',
      description: 'Braxton Studios is proud to be in development with the King\'s Trust, scaling operations and supporting established clients and partners in 2026.',
      datePublished: '2026-03-10T00:00:00+00:00',
      dateModified: '2026-03-10T00:00:00+00:00',
      author: { '@type': 'Organization', name: 'Braxton Studios', url: 'https://braxtonstudios.com' },
      publisher: { '@type': 'Organization', name: 'Braxton Studios', logo: { '@type': 'ImageObject', url: 'https://braxtonstudios.com/images/BS_transparent_2026.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://braxtonstudios.com/stories/kings-trust' },
      image: 'https://braxtonstudios.com/images/arran_bs_mobile.jpg'
    }
  });
});

router.get('/stories/shiny-list', (req, res) => {
  res.render('story-shiny-list', {
    ...defaults,
    canonicalPath: '/stories/shiny-list',
    ogType: 'article',
    pageTitle: 'Two Hearts Secures Shiny List Award: Braxton Studios',
    pageDescription: 'Alasdair Braxton\'s short film Two Hearts has been officially recognised on the prestigious Shiny List, celebrating emerging directorial talent.',
    ogImage: '/images/kenmore-6-2.jpg',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: 'Alasdair Braxton\'s Two Hearts Secures Shiny List Award',
      description: 'Alasdair Braxton\'s short film Two Hearts has been officially recognised on the prestigious Shiny List, celebrating emerging directorial talent.',
      datePublished: '2026-03-01T00:00:00+00:00',
      dateModified: '2026-03-01T00:00:00+00:00',
      author: { '@type': 'Organization', name: 'Braxton Studios', url: 'https://braxtonstudios.com' },
      publisher: { '@type': 'Organization', name: 'Braxton Studios', logo: { '@type': 'ImageObject', url: 'https://braxtonstudios.com/images/BS_transparent_2026.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://braxtonstudios.com/stories/shiny-list' },
      image: 'https://braxtonstudios.com/images/al-banus.jpg'
    }
  });
});

router.get('/stories/flatwarming-screening', (req, res) => {
  res.render('story-flatwarming-screening', {
    ...defaults,
    canonicalPath: '/stories/flatwarming-screening',
    ogType: 'article',
    pageTitle: 'The Flatwarming Screening at Beautiful Sunday\'s Film Club: Braxton Studios',
    pageDescription: 'The Flatwarming secures an intimate screening at Beautiful Sunday\'s Film Club at the historic Old Toll Bar in Glasgow.',
    ogImage: '/images/flatwarming-18.jpg',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: 'The Flatwarming Secures Screening at Beautiful Sunday\'s Film Club',
      description: 'The Flatwarming secures an intimate screening at Beautiful Sunday\'s Film Club at the historic Old Toll Bar in Glasgow.',
      datePublished: '2025-09-01T00:00:00+00:00',
      dateModified: '2025-09-01T00:00:00+00:00',
      author: { '@type': 'Organization', name: 'Braxton Studios', url: 'https://braxtonstudios.com' },
      publisher: { '@type': 'Organization', name: 'Braxton Studios', logo: { '@type': 'ImageObject', url: 'https://braxtonstudios.com/images/BS_transparent_2026.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://braxtonstudios.com/stories/flatwarming-screening' },
      image: 'https://braxtonstudios.com/images/flatwarming-18.jpg'
    }
  });
});

router.get('/stories/sky-kings-trust', (req, res) => {
  res.render('story-sky-kings-trust', {
    ...defaults,
    canonicalPath: '/stories/sky-kings-trust',
    ogType: 'article',
    pageTitle: 'Filming Sky and The King\'s Trust\'s New Programme: Braxton Studios',
    pageDescription: 'Braxton Studios provided video and photography coverage for Empowering the Next Generation, a Sky and The King\'s Trust programme for young people in news and sport.',
    ogImage: '/images/sky-kings-trust-room-graded.jpg',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: 'Filming Sky and The King\'s Trust\'s New Programme for Young People in News and Sport',
      description: 'Braxton Studios provided video and photography coverage for Empowering the Next Generation, a Sky and The King\'s Trust programme for young people in news and sport.',
      datePublished: '2026-12-03T00:00:00+00:00',
      dateModified: '2026-12-03T00:00:00+00:00',
      author: { '@type': 'Organization', name: 'Braxton Studios', url: 'https://braxtonstudios.com' },
      publisher: { '@type': 'Organization', name: 'Braxton Studios', logo: { '@type': 'ImageObject', url: 'https://braxtonstudios.com/images/BS_transparent_2026.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://braxtonstudios.com/stories/sky-kings-trust' },
      image: 'https://braxtonstudios.com/images/sky-kings-trust-room-graded.jpg'
    }
  });
});

router.get('/stories/ls-productions', (req, res) => {
  res.render('story-ls-productions', {
    ...defaults,
    canonicalPath: '/stories/ls-productions',
    ogType: 'article',
    pageTitle: 'Braxton Studios Named a Trusted LS Productions Supplier: Braxton Studios',
    pageDescription: 'Braxton Studios has been accepted into LS Productions\' database of trusted suppliers, providing video production and YouTube strategy services across its network.',
    ogImage: '/images/edinburgh.jpg',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: 'Braxton Studios Named a Trusted LS Productions Supplier',
      description: 'Braxton Studios has been accepted into LS Productions\' database of trusted suppliers, providing video production and YouTube strategy services across its network.',
      datePublished: '2026-09-25T00:00:00+00:00',
      dateModified: '2026-09-25T00:00:00+00:00',
      author: { '@type': 'Organization', name: 'Braxton Studios', url: 'https://braxtonstudios.com' },
      publisher: { '@type': 'Organization', name: 'Braxton Studios', logo: { '@type': 'ImageObject', url: 'https://braxtonstudios.com/images/BS_transparent_2026.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://braxtonstudios.com/stories/ls-productions' },
      image: 'https://braxtonstudios.com/images/edinburgh.jpg'
    }
  });
});

router.get('/stories/techscaler', (req, res) => {
  res.render('story-techscaler', {
    ...defaults,
    canonicalPath: '/stories/techscaler',
    ogType: 'article',
    pageTitle: 'Braxton Studios Enters Techscaler\'s Early Stage Programme: Braxton Studios',
    pageDescription: 'Braxton Studios has been accepted into Techscaler, Scotland\'s national tech scaling programme, focusing on customer discovery, product development, and investment readiness.',
    ogImage: '/images/Glasgow night xmas markets-3.jpeg',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: 'Braxton Studios Enters Techscaler\'s Early Stage Programme',
      description: 'Braxton Studios has been accepted into Techscaler, Scotland\'s national tech scaling programme, focusing on customer discovery, product development, and investment readiness.',
      datePublished: '2026-03-27T00:00:00+00:00',
      dateModified: '2026-03-27T00:00:00+00:00',
      author: { '@type': 'Organization', name: 'Braxton Studios', url: 'https://braxtonstudios.com' },
      publisher: { '@type': 'Organization', name: 'Braxton Studios', logo: { '@type': 'ImageObject', url: 'https://braxtonstudios.com/images/BS_transparent_2026.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://braxtonstudios.com/stories/techscaler' },
      image: 'https://braxtonstudios.com/images/Glasgow night xmas markets-3.jpeg'
    }
  });
});

router.get('/contact', (req, res) => {
  res.render('contact', {
    ...defaults,
    canonicalPath: '/contact',
    pageTitle: 'Contact: Braxton Studios',
    pageDescription: 'Get in touch with Braxton Studios. Tell us about your project and get a reply within 24 hours.',
    ogImage: '/images/favicon.jpg',
    schema: breadcrumb('Contact', '/contact')
  });
});

router.get('/forthside', (req, res) => {
  res.render('forthside', {
    ...defaults,
    canonicalPath: '/forthside',
    pageTitle: 'Braxton at Forthside, Concept: Braxton Studios',
    pageDescription: 'A concept for a creator and YouTube production base at the former MOD Forthside site in Stirling.',
    ogImage: '/forthside-concept/film-holding.jpg',
    noindex: true
  });
});

router.get('/casting', (req, res) => {
  res.render('casting', {
    ...defaults,
    canonicalPath: '/casting',
    pageTitle: 'Casting Calls: Braxton Studios',
    pageDescription: 'Two ways to work with Braxton Studios: join Creucast, our creator collective, or apply to an open casting call for an upcoming production.',
    ogImage: '/images/irix_braxton studios.JPG',
    schema: breadcrumb('Casting Calls', '/casting'),
    noindex: true
  });
});

router.get('/casting/university-student', (req, res) => {
  res.render('casting-university-student', {
    ...defaults,
    canonicalPath: '/casting/university-student',
    pageTitle: 'Casting Call: University Student: Braxton Studios',
    pageDescription: 'Open casting call: a current university student (18+) for a YouTube short-form video, shot in Glasgow/Edinburgh.',
    ogImage: '/images/irix_braxton studios.JPG',
    schema: breadcrumb('University Student', '/casting/university-student'),
    noindex: true
  });
});

router.get('/creucast', (req, res) => {
  res.render('creucast', {
    ...defaults,
    canonicalPath: '/creucast',
    pageTitle: 'Creucast, Join the Creator Collective: Braxton Studios',
    pageDescription: 'Creucast is a Scotland-based creator collective from Braxton Studios. 8 creators, monthly content days, crew for each other. 4 spots left.',
    ogImage: '/images/creucast.jpg',
    schema: breadcrumb('Creucast', '/creucast')
  });
});

router.get('/creucast/apply', (req, res) => {
  res.render('creucast-apply', {
    ...defaults,
    canonicalPath: '/creucast/apply',
    pageTitle: 'Apply, Creucast: Braxton Studios',
    pageDescription: 'Apply to join Creucast, a Scotland-based creator collective from Braxton Studios.',
    ogImage: '/images/creucast.jpg'
  });
});

router.get('/faqs', (req, res) => {
  res.render('faqs', {
    ...defaults,
    canonicalPath: '/faqs',
    pageTitle: 'FAQs: Braxton Studios',
    pageDescription: "Frequently asked questions about Braxton Studios, Scotland's digital entertainment studio. Learn about our YouTube production, brand campaigns, original content, pricing, and how to work with us.",
    faqs,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a.replace(/<[^>]+>/g, '')
        }
      }))
    }
  });
});

router.get('/privacy-policy', (req, res) => {
  res.render('privacy-policy', {
    ...defaults,
    canonicalPath: '/privacy-policy',
    pageTitle: 'Privacy Policy: Braxton Studios',
    pageDescription: 'Braxton Studios privacy policy. How we collect, use, and protect your personal information.'
  });
});

router.get('/cookie-policy', (req, res) => {
  res.render('cookie-policy', {
    ...defaults,
    canonicalPath: '/cookie-policy',
    pageTitle: 'Cookie Policy: Braxton Studios',
    pageDescription: 'Braxton Studios cookie policy. How we use cookies and similar technologies on our website.'
  });
});

router.get('/terms-and-conditions', (req, res) => {
  res.render('terms-and-conditions', {
    ...defaults,
    canonicalPath: '/terms-and-conditions',
    pageTitle: 'Terms & Conditions: Braxton Studios',
    pageDescription: 'Braxton Studios terms and conditions, covering website use, digital product purchases, and refunds.'
  });
});

router.get('/sitemap.xml', (req, res) => {
  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/showcases', priority: '0.8', changefreq: 'monthly' },
    { loc: '/films', priority: '0.8', changefreq: 'monthly' },
    { loc: '/stories', priority: '0.8', changefreq: 'weekly' },
    { loc: '/products', priority: '0.7', changefreq: 'monthly' },
    // { loc: '/services', priority: '0.8', changefreq: 'monthly' },
    { loc: '/youtube-audit', priority: '0.8', changefreq: 'monthly' },
    { loc: '/luts', priority: '0.6', changefreq: 'monthly' },
    { loc: '/showcases/building-brand-advocacy', priority: '0.6', changefreq: 'yearly' },
    { loc: '/showcases/adum', priority: '0.6', changefreq: 'yearly' },
    { loc: '/showcases/archerfield', priority: '0.6', changefreq: 'yearly' },
    { loc: '/showcases/google-gemini', priority: '0.6', changefreq: 'yearly' },
    { loc: '/films/the-flatwarming', priority: '0.6', changefreq: 'yearly' },
    { loc: '/films/tedrad', priority: '0.6', changefreq: 'monthly' },
    // { loc: '/about/alasdair-braxton', priority: '0.5', changefreq: 'yearly' },
    { loc: '/stories/sky-kings-trust', priority: '0.7', changefreq: 'yearly' },
    { loc: '/stories/ls-productions', priority: '0.7', changefreq: 'yearly' },
    { loc: '/stories/cannes-2026', priority: '0.7', changefreq: 'yearly' },
    // { loc: '/stories/kings-trust', priority: '0.7', changefreq: 'yearly' },
    { loc: '/stories/shiny-list', priority: '0.7', changefreq: 'yearly' },
    { loc: '/stories/flatwarming-screening', priority: '0.7', changefreq: 'yearly' },
    { loc: '/stories/techscaler', priority: '0.7', changefreq: 'yearly' },
    { loc: '/about', priority: '0.7', changefreq: 'yearly' },
    { loc: '/contact', priority: '0.7', changefreq: 'yearly' },
    { loc: '/creucast', priority: '0.6', changefreq: 'weekly' },
    // { loc: '/casting', priority: '0.6', changefreq: 'weekly' },
    // { loc: '/casting/university-student', priority: '0.6', changefreq: 'weekly' },
    { loc: '/faqs', priority: '0.4', changefreq: 'yearly' },
    { loc: '/privacy-policy', priority: '0.2', changefreq: 'yearly' },
    { loc: '/cookie-policy', priority: '0.2', changefreq: 'yearly' },
    { loc: '/terms-and-conditions', priority: '0.2', changefreq: 'yearly' }
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>https://braxtonstudios.com${p.loc}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
  res.set('Content-Type', 'application/xml');
  res.send(xml);
});

router.get('/news-sitemap.xml', (req, res) => {
  const stories = [
    {
      loc: '/stories/sky-kings-trust',
      title: 'Filming Sky and The King\'s Trust\'s New Programme for Young People in News and Sport',
      date: '2026-12-03T00:00:00+00:00'
    },
    {
      loc: '/stories/ls-productions',
      title: 'Braxton Studios Named a Trusted LS Productions Supplier',
      date: '2026-09-25T00:00:00+00:00'
    },
    {
      loc: '/stories/cannes-2026',
      title: 'Unpacking Cannes Lions 2026: Braxton Studios Debrief',
      date: '2026-06-26T00:00:00+00:00'
    },
    {
      loc: '/stories/shiny-list',
      title: 'Alasdair Braxton\'s Two Hearts Secures Shiny List Award',
      date: '2026-03-01T00:00:00+00:00'
    },
    {
      loc: '/stories/flatwarming-screening',
      title: 'The Flatwarming Secures Screening at Beautiful Sunday\'s Film Club',
      date: '2025-09-01T00:00:00+00:00'
    },
    {
      loc: '/stories/techscaler',
      title: 'Braxton Studios Enters Techscaler\'s Early Stage Programme',
      date: '2026-03-27T00:00:00+00:00'
    }
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${stories.map(s => `  <url>
    <loc>https://braxtonstudios.com${s.loc}</loc>
    <news:news>
      <news:publication>
        <news:name>Braxton Studios</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${s.date}</news:publication_date>
      <news:title>${s.title}</news:title>
    </news:news>
  </url>`).join('\n')}
</urlset>`;
  res.set('Content-Type', 'application/xml');
  res.send(xml);
});

module.exports = router;
