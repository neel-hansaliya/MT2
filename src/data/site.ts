export const profile = {
  name: 'Meshwa Thaker', firstName: 'MESHVA', lastName: 'THAKER',
  role: 'FASHION MODEL',
  tagline: 'FASHION | FILM | EDITORIAL | COMMERCIAL | PRINT',
  email: 'hello@example.com',
  instagram: 'https://instagram.com/',
  location: 'Available worldwide',
  bio: 'A fashion and editorial model passionate about telling stories through photography, movement, and personal style. Available for campaigns, runway, film, and creative collaborations.',
  stats: [
    { label: 'HEIGHT', value: '5′ 10″' }, { label: 'WEIGHT', value: '140 lbs' },
    { label: 'EYES', value: 'BROWN' }, { label: 'WAIST', value: '25″' },
    { label: 'INSEAM', value: '32″' }, { label: 'HAIR', value: 'BROWN' },
  ],
};
// Replace SVG paths with your JPG/PNG files inside public/images.
export const images = {
  heroMain: '/images/hero-main.svg', heroSide: '/images/hero-side.svg',
  about: '/images/about.svg', stats: '/images/stats.svg', footer: '/images/footer.svg',
  headshots: Array.from({ length: 7 }, (_, i) => `/images/headshot-${i + 1}.svg`),
  lifestyle: Array.from({ length: 7 }, (_, i) => `/images/lifestyle-${i + 1}.svg`),
};
