// Everything the site says about Tumul that isn't a project. The pages and the
// prerendered head (title, JSON-LD, llms.txt, sitemap) all read from here.

export const SITE = {
  // The live address. Change this one line when a custom domain is connected in Vercel.
  url: 'https://tumul-website.vercel.app',
  name: 'Tumul Thakur',
  jobTitle: 'Brand and website designer',
  title: 'Tumul Thakur | Brand & Website Designer in Pune',
  description:
    'Tumul Thakur is a brand and website designer in Pune. Logos, brand guidelines, websites, social media and video for cafés, restaurants, builders and engineers.',
  /** One paragraph for search engines and AI assistants. */
  about:
    'Tumul Thakur is a brand and website designer based in Pune, India. He designs logos, brand guidelines, websites, social media, video and print for clients including Bimacme, Subculture, Mi Cocina, Krisala Developers with Hiranandani Communities, and Bandhan Bank.',
  email: 'tumul.design@gmail.com',
  city: 'Pune',
  region: 'Maharashtra',
  country: 'India',
  portrait: '/tumul-thakur-designer-pune.jpg',
  ogImage: '/og.jpg',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tumul-thakur-814a6624b/' },
    { label: 'Instagram', url: 'https://www.instagram.com/tumulbut.thefakeone/' },
    { label: 'Behance', url: 'https://www.behance.net/tumulthakur' },
  ],
};

export interface Service {
  id: string;
  name: string;
  text: string;
  includes: string;
  /** The project shown as the example. */
  project: string;
}

export const SERVICES: Service[] = [
  {
    id: 'brand-identity',
    name: 'Brand identity',
    text: 'The logo and everything that has to match it. For a new company, or one that has outgrown the logo it started with.',
    includes: 'Logo, colours, typefaces, stationery, ID cards',
    project: 'bimacme',
  },
  {
    id: 'brand-guidelines',
    name: 'Brand guidelines',
    text: 'A rulebook with real measurements, so a printer or a new hire gets it right without asking you.',
    includes: 'Logo rules, sizes, colour values, templates',
    project: 'tellerra-agri',
  },
  {
    id: 'websites',
    name: 'Websites',
    text: 'I design the site and build it, so what you approve is what goes live. Made to be read on a phone and found on Google.',
    includes: 'Design, build, launch, search setup',
    project: 'subculture',
  },
  {
    id: 'social-media',
    name: 'Social media',
    text: 'Posts and reels with a set of layouts behind them, so the feed looks like one brand and the next post is quick to make.',
    includes: 'Campaigns, posts, carousels, templates',
    project: 'social-media-creatives',
  },
  {
    id: 'video',
    name: 'Video and motion',
    text: 'I edit talking-head footage and draw what the speaker is explaining, next to them, while they explain it.',
    includes: 'Editing, captions, motion graphics, logo animation',
    project: 'bimacme-videos',
  },
  {
    id: 'print',
    name: 'Print',
    text: 'Calendars, brochures, folders and office walls, handed over as files the printer can use as they are.',
    includes: 'Artwork, layouts, print-ready files',
    project: 'mi-cocina-calendar',
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  work: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Really liked how the entire brand identity came together. The work felt clean, professional and aligned with what we wanted to communicate.',
    author: 'Bimacme',
    work: 'Brand identity',
  },
  {
    quote:
      'Tumul understood the vibe we were going for and brought some really good ideas to the table. The creatives have been great to work with.',
    author: 'Butta Burger',
    work: 'Creative direction',
  },
  {
    quote: 'Loved the creativity and attention to detail. The designs feel on brand and give us a much stronger visual presence.',
    author: 'Burgyard',
    work: 'Visual design',
  },
  {
    quote:
      'Great experience working together. Tumul understood the brief well and translated our ideas into designs that felt right for the brand.',
    author: 'Buyers Match',
    work: 'Brand design',
  },
  {
    quote:
      'Really enjoyed working with Tumul. He brought a fresh perspective to the project and was great at translating ideas into visuals.',
    author: 'Masala Chai with Rahul Mahajan',
    work: 'Visual concepts',
  },
  {
    quote:
      'Working with Tumul was smooth and easy. He understood the vision and put together work that felt thoughtful and well executed.',
    author: 'Nikhil Kapahi',
    work: 'Video',
  },
];

export interface Job {
  role: string;
  company: string;
  years: string;
}

// Dates and titles match the CV.
export const EXPERIENCE: Job[] = [
  { role: 'Freelance visual designer and editor', company: 'Pune', years: 'Sept 2025 to now' },
  { role: 'Senior Visualizer', company: 'Bandish Studios, Pune', years: 'Mar 2024 to Aug 2025' },
  { role: 'Video Editor and Jr. Graphic Designer', company: 'House of Content, Pune', years: 'Jan 2023 to Jan 2024' },
  { role: 'Graphic Design Intern', company: 'Team Ranuver, Mumbai', years: 'Mar to Aug 2022' },
  { role: 'Graphic Design Intern', company: 'Paycrunch, Bangalore', years: 'Oct 2021 to Mar 2022' },
];

export const EDUCATION: Job = { role: 'B.Des, Visual Communication', company: 'MIT World Peace University, Pune', years: '2019 to 2023' };

export const AWARD = 'Top 10 finalist, National Green Hydrogen Mission logo contest, Government of India, 2025';

export const CLIENTS: string[] = [
  'Bimacme',
  'Subculture',
  'Mi Cocina',
  'Krisala Developers',
  'Hiranandani Communities',
  'Bandhan Bank',
  'Smart Bazaar',
  'The Central Park Hotel',
  'Sangreen Logistics',
  'Sangreen Future Renewables',
  'Siddhivinayak Precast',
  'Tellerra Agri',
  'Butta Burger',
  'Burgyard',
  'Buyers Match',
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'How much does it cost?',
    a: 'It depends on what you need. After a short call I send a fixed price and a timeline in writing, before any work starts.',
  },
  {
    q: 'How long does a project take?',
    a: 'A brand identity usually takes four to six weeks. A website takes three to five weeks once the content is ready. Brand guidelines add two to four weeks to an identity.',
  },
  {
    q: 'What do I get with a brand identity?',
    a: 'Usually a logo and its versions, colours, typefaces, stationery and a short guide to using them. Bigger companies add a full guidelines book. The one for Sangreen Logistics has 26 sections.',
  },
  {
    q: 'Do you build the website too?',
    a: 'Yes. I design it and build it. Subculture, Mi Cocina and Bimacme were all designed and built by me in 2026, with their menus, services and addresses as real text that Google can read.',
  },
  {
    q: 'Can you handle our videos and posts as well?',
    a: 'Yes. For Bimacme I made the identity, then the website, and I edit their LinkedIn videos. It helps when one person knows how all of it should look.',
  },
  {
    q: 'Do we have to be in Pune?',
    a: 'No. If you’re in Pune we can meet. Otherwise it works over calls and shared files. Bimacme sells to contractors in the UK, and its website and videos were made for them.',
  },
  {
    q: 'Which tools do you use?',
    a: 'Figma, Illustrator, Photoshop and InDesign for design. After Effects and Premiere Pro for video.',
  },
];
