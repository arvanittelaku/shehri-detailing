// ─────────────────────────────────────────────────────────────
// SITE CONTENT (SQ / EN)
// All visible text lives here so the owner's corrections can be
// applied in one place.
// ─────────────────────────────────────────────────────────────

export type Lang = 'sq' | 'en'

export const BUSINESS = {
  name: 'Shehri Detailing Garage',
  address: 'Ukë Sadiku, Prishtinë 10000, Kosovo',
  phoneDisplay: '+383 49 233 141',
  phoneHref: 'tel:+38349233141',
  // NOTE: Rating snapshot from research. Re-check on Google before launch.
  rating: '5.0',
  reviews: 17,
  // Google Maps search links (no API key needed)
  mapsReviews: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Shehri Detailing Garage Prishtinë'),
  mapsDirections: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Shehri Detailing Garage, Ukë Sadiku, Prishtinë 10000, Kosovo'),
  // NOTE: Phone not confirmed as WhatsApp. Do not add a WhatsApp link until the owner confirms.
}

// Stock photography from Unsplash (Unsplash License).
// DEMO ONLY: these are NOT Shehri customer projects. Replace them with
// photos supplied or approved by the business before publication.
const u = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`

export const IMG = {
  hero: (w: number) => u('1492144534655-ae79c964c9d7', w),
  about: u('1607860108855-64acf2078ed9', 1200, 1400),
  services: [
    u('1621007947382-bb3c3994e3fb', 1000, 1250),
    u('1520340356584-f9917d1eea6f', 1000, 1250),
    u('1606664515524-ed2f786a0bd6', 1000, 1250),
    u('1558981403-c5f9899a28bc', 1000, 1250),
  ],
  gallery: [
    { id: '1542282088-fe8426682b8f', tall: true },
    { id: '1503376780353-7e6692767b70', tall: false },
    { id: '1617814076367-b759c7d7e738', tall: false },
    { id: '1618843479313-40f8afb4b4d8', tall: true },
    { id: '1514316454349-750a7fd3da3a', tall: false },
    { id: '1580273916550-e323be2ae537', tall: true },
    { id: '1609521263047-f8f205293f24', tall: false },
    { id: '1606577924006-27d39b132ae2', tall: false },
  ].map((g) => ({ thumb: u(g.id, 800, g.tall ? 1000 : 560), full: u(g.id, 1800), tall: g.tall })),
}

export const T = {
  sq: {
    nav: { home: 'Ballina', services: 'Shërbimet', gallery: 'Galeria', about: 'Rreth Nesh', contact: 'Kontakti', cta: 'Na Kontaktoni' },
    a11y: {
      menuOpen: 'Hap menynë', menuClose: 'Mbyll menynë', lang: 'Zgjidhni gjuhën', home: 'Shehri Detailing Garage, kthehu në fillim',
      scroll: 'Lëviz poshtë', close: 'Mbyll', prev: 'Fotografia e mëparshme', next: 'Fotografia e radhës', openImg: 'Hap fotografinë',
      stars: 'Vlerësim 5 nga 5 yje', newTab: '(hapet në skedë të re)',
    },
    hero: {
      loc: 'Prishtinë, Kosovë',
      title: ['PERFEKSIONI', 'NË ÇDO DETAJ.'],
      sub: 'Detaje që bëjnë diferencën. Zbuloni një qasje më të kujdesshme ndaj pamjes dhe pastërtisë së automjetit tuaj.',
      cta1: 'Na Kontaktoni', cta2: 'Eksploroni Galerinë',
      imgAlt: 'Veturë e errët sportive në një garazh me ndriçim dramatik',
    },
    about: {
      kicker: 'Rreth Nesh',
      title: 'KUJDESI QË VËREHET NË ÇDO DETAJ.',
      p1: 'Shehri Detailing Garage është një biznes i dedikuar kujdesit dhe detajimit të automjeteve në Prishtinë.',
      p2: 'Për ne, detajet kanë rëndësi. Qëllimi është që çdo automjet të marrë vëmendjen dhe kujdesin që meriton.',
      imgAlt: 'Larje e kujdesshme me dorë e një veture të zezë',
      tags: ['Vetura', 'Motoçikleta', 'Prishtinë'],
    },
    services: {
      kicker: 'Shërbimet',
      title: 'KUJDES I PLOTË PËR AUTOMJETIN TUAJ.',
      intro: 'Kontaktoni për të biseduar rreth nevojave të automjetit tuaj dhe shërbimeve në dispozicion.',
      items: [
        { t: 'Detajimi i Brendshëm', d: 'Pastrim i kujdesshëm i kabinës, ulëseve dhe sipërfaqeve të brendshme, për një ambient të freskët dhe të rregullt.', alt: 'Veturë e errët në një ambient garazhi' },
        { t: 'Detajimi i Jashtëm', d: 'Larje dhe kujdes i detajuar për karocerinë, në mënyrë që automjeti të duket në formën më të mirë.', alt: 'Larje me presion e një veture sportive' },
        { t: 'Kujdesi për Automjetet', d: 'Kujdes i rregullt që e mban automjetin tuaj të pastër dhe të prezantueshëm gjatë gjithë kohës.', alt: 'Veturë e zezë luksoze nga përpara' },
        { t: 'Detajimi i Motoçikletave', d: 'Vëmendje e njëjtë ndaj detajeve edhe për motoçikletat — nga pjesët metalike te detajet më të vogla.', alt: 'Motoçikletë para një muri modern' },
      ],
      more: 'Pyetni për shërbimin',
    },
    gallery: {
      kicker: 'Galeria',
      title: 'NË FOKUS: DETAJET.',
      note: 'Fotografi ilustruese për këtë propozim. Do të zëvendësohen me fotografi të punëve reale të Shehri Detailing Garage.',
      alts: ['Detaj i fenerit të një veture të bardhë', 'Veturë sportive e zezë në lëvizje', 'Veturë e zezë sportive para portit', 'Veturë sportive gri me reflektime', 'Detaj i kapakut të motorit dhe fenerit', 'Veturë gri e pastër në natyrë', 'Veturë në një ambient të errët urban', 'Detaj nga afër i fenerit dhe karocerisë së kuqe'],
    },
    reviews: {
      kicker: 'Vlerësimet',
      label: 'vlerësime në Google',
      note: 'Të dhënat sipas Google Maps në kohën e hulumtimit.',
      cta: 'Lexoni Vlerësimet në Google',
    },
    contact: {
      kicker: 'Kontakti',
      title: 'LE TË FLASIM PËR AUTOMJETIN TUAJ.',
      addr: 'Adresa', phone: 'Telefoni', hours: 'Orari',
      weekdays: 'E hënë – E premte', weekend: 'Ju lutemi na kontaktoni për orarin e fundjavës.',
      call: 'Telefononi Tani', dir: 'Merrni Udhëzimet',
    },
    footer: {
      rights: 'Të gjitha të drejtat e rezervuara.',
      demo: 'Koncept uebfaqeje i përgatitur si propozim. Informacionet e biznesit dhe përmbajtja vizuale i nënshtrohen miratimit të pronarit.',
    },
  },
  en: {
    nav: { home: 'Home', services: 'Services', gallery: 'Gallery', about: 'About', contact: 'Contact', cta: 'Contact Us' },
    a11y: {
      menuOpen: 'Open menu', menuClose: 'Close menu', lang: 'Choose language', home: 'Shehri Detailing Garage, back to top',
      scroll: 'Scroll down', close: 'Close', prev: 'Previous photo', next: 'Next photo', openImg: 'Open photo',
      stars: 'Rated 5 out of 5 stars', newTab: '(opens in a new tab)',
    },
    hero: {
      loc: 'Prishtina, Kosovo',
      title: ['PERFECTION', 'IN EVERY DETAIL.'],
      sub: "Details that make the difference. Discover a more meticulous approach to your vehicle's appearance and cleanliness.",
      cta1: 'Contact Us', cta2: 'Explore Gallery',
      imgAlt: 'Dark sports car in a dramatically lit garage',
    },
    about: {
      kicker: 'About',
      title: 'CARE THAT SHOWS IN EVERY DETAIL.',
      p1: 'Shehri Detailing Garage is a business dedicated to vehicle care and detailing in Prishtina.',
      p2: 'Details matter. The goal is to give every vehicle the attention and care it deserves.',
      imgAlt: 'Careful hand wash of a black car',
      tags: ['Cars', 'Motorcycles', 'Prishtina'],
    },
    services: {
      kicker: 'Services',
      title: 'COMPLETE CARE FOR YOUR VEHICLE.',
      intro: "Get in touch to discuss your vehicle's needs and the services available.",
      items: [
        { t: 'Interior Detailing', d: 'Careful cleaning of the cabin, seats and interior surfaces for a fresh, well-kept space.', alt: 'Dark car in a garage setting' },
        { t: 'Exterior Detailing', d: 'Detailed washing and care for the bodywork, so your vehicle looks its very best.', alt: 'Pressure washing a sports car' },
        { t: 'Vehicle Care', d: 'Regular care that keeps your vehicle clean and presentable at all times.', alt: 'Black luxury car from the front' },
        { t: 'Motorcycle Detailing', d: 'The same attention to detail for motorcycles — from metal parts to the smallest details.', alt: 'Motorcycle in front of a modern wall' },
      ],
      more: 'Ask about this service',
    },
    gallery: {
      kicker: 'Gallery',
      title: 'IN FOCUS: THE DETAILS.',
      note: "Illustrative photography for this proposal. To be replaced with photos of Shehri Detailing Garage's real work.",
      alts: ['Headlight detail of a white car', 'Black sports car in motion', 'Black sports car by the harbour', 'Grey sports car with reflections', 'Bonnet and headlight close-up', 'Clean grey car outdoors', 'Car in a dark urban setting', 'Close-up of a headlight and red bodywork'],
    },
    reviews: {
      kicker: 'Reviews',
      label: 'Google reviews',
      note: 'Figures from Google Maps at the time of research.',
      cta: 'Read Google Reviews',
    },
    contact: {
      kicker: 'Contact',
      title: "LET'S TALK ABOUT YOUR VEHICLE.",
      addr: 'Address', phone: 'Phone', hours: 'Hours',
      weekdays: 'Monday – Friday', weekend: 'Please contact us to confirm weekend hours.',
      call: 'Call Now', dir: 'Get Directions',
    },
    footer: {
      rights: 'All rights reserved.',
      demo: 'Website concept prepared as a proposal. Business information and visual content subject to owner approval.',
    },
  },
} as const

// PROPOSAL NOTE (services): The four categories above are proposed from the
// business category and customer feedback. They are NOT a confirmed menu.
// The owner must confirm them before publication. No prices are shown on purpose.
