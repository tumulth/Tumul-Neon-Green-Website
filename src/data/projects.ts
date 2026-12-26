// Every project on the site. The home page, the work page, each project page and the
// search-engine data are all built from this list, in this order.

export type Kind = 'Websites' | 'Branding' | 'Social and video' | 'Print';

/** A picture. `k` is a key from src/data/images.json (made by `npm run images`). */
export interface Picture {
  k: string;
  alt: string;
  caption?: string;
}

/** A video file served from public/video, or a film hosted on YouTube. */
export interface Film {
  src?: string;
  youtube?: string;
  poster?: string;
  title: string;
  text: string;
  length: string;
  /** Portrait videos get a narrower frame. */
  portrait?: boolean;
}

export interface Chapter {
  title: string;
  text: string[];
  /** wide: one under the other. pair / three: columns. phones: phone screens in a row. gallery: small, click to enlarge. */
  layout?: 'wide' | 'pair' | 'three' | 'phones' | 'gallery';
  pictures?: Picture[];
  films?: Film[];
  /** A short silent screen recording that plays while it is on screen. */
  clip?: { src: string; poster: string; alt: string };
  /** Short facts set as a list beside the text. */
  points?: string[];
}

export interface Project {
  id: string;
  title: string;
  kind: Kind;
  /** One or two words: "Website", "Brand identity". */
  discipline: string;
  client: string;
  /** Made for myself, with no client behind it. */
  concept?: boolean;
  place?: string;
  agency?: string;
  year: string;
  did: string[];
  /** One sentence under the title. */
  intro: string;
  /** Meta description and link previews, under about 155 characters. */
  summary: string;
  seoTitle: string;
  cover: string;
  coverAlt: string;
  hero: Picture;
  /** Picture used on cards. Defaults to the hero. */
  card?: Picture;
  liveUrl?: string;
  brief: string[];
  chapters: Chapter[];
  colours?: { name: string; hex: string; use: string }[];
  type?: string;
  result: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'subculture',
    title: 'Subculture',
    kind: 'Websites',
    discipline: 'Website',
    client: 'Subculture, café and kitchen',
    place: 'Aundh, Pune',
    year: '2026',
    did: ['Website design', 'Art direction', 'Build'],
    intro: 'A website for a café in Aundh that puts the whole menu, prices included, in the café’s own cobalt blue.',
    summary:
      'Website for Subculture, a café in Aundh, Pune. The full menu with prices, the café’s five ideals and how to get there, designed and built by Tumul Thakur.',
    seoTitle: 'Subculture café website, Aundh, Pune | Tumul Thakur',
    cover: '/covers/subculture.jpg',
    coverAlt: 'Subculture café website home screen: a latte in a blue Subculture cup on a cobalt background',
    hero: { k: 'subculture/desktop-01', alt: 'Subculture website home screen: a latte in a blue Subculture cup on a cobalt background' },
    liveUrl: 'https://subculture-website-03out.vercel.app/',
    brief: [
      'Subculture is a café and kitchen in Aundh that calls itself a creative coffee community. Most café websites are a logo, a few photos and a link to Instagram.',
      'That leaves out what people open the site to find: what’s on the menu, what it costs, when the place is open and how to get there. So I started with those four questions.',
    ],
    chapters: [
      {
        title: 'One cup, one colour',
        text: [
          'The café already had a strong cobalt blue on its cups. I used it as the page itself, so the first thing you see is a coffee sitting on its own colour.',
          'As you scroll the page moves from cobalt to stone to near-black, which marks where the introduction ends and the menu starts.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'subculture/desktop-02', alt: 'Introduction to Subculture on a warm stone background' },
          { k: 'subculture/desktop-03', alt: 'Photograph of the Subculture coffee bar, full screen' },
        ],
      },
      {
        title: 'The menu is the main page',
        text: [
          'Every drink and dish is on the page with its price, split the way the café is split: the bar and the kitchen. It is set like a menu board, with the item on the left and the price on the right.',
          'It is all real text, not a PDF or a photo of a menu, so it reads properly on a phone and shows up in search.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'subculture/desktop-07', alt: 'The bar menu on black, each drink with its price' },
          { k: 'subculture/desktop-04', alt: 'A strip of drinks photographed one by one, moving across the page' },
        ],
      },
      {
        title: 'Five ideals you can open',
        text: ['The café had written five short ideals. A wall of text would have buried them, so they sit as a list and each one opens when you want it.'],
        layout: 'pair',
        pictures: [
          { k: 'subculture/desktop-05', alt: 'The five Subculture ideals as a list' },
          { k: 'subculture/desktop-06', alt: 'One of the ideals opened to show its text and picture' },
        ],
      },
      {
        title: 'On a phone',
        text: ['Most people look up a café on the way there. The phone version keeps the same order and puts hours, address and directions one tap away.'],
        layout: 'phones',
        clip: { src: '/video/subculture-scroll.mp4', poster: 'subculture/scroll-poster', alt: 'Screen recording: scrolling through the Subculture website on a phone' },
        pictures: [
          { k: 'subculture/phone-01', alt: 'Subculture home screen on a phone' },
          { k: 'subculture/phone-02', alt: 'Subculture menu on a phone' },
          { k: 'subculture/phone-03', alt: 'Subculture visit and opening hours on a phone' },
        ],
      },
    ],
    colours: [
      { name: 'Cobalt', hex: '#33379D', use: 'Opening screen and cups' },
      { name: 'Night', hex: '#0C0C0E', use: 'Menus' },
      { name: 'Stone', hex: '#BAB3A9', use: 'Introduction' },
      { name: 'Lilac white', hex: '#DCDCE8', use: 'Type on blue' },
    ],
    type: 'Archivo for headings, Geist Mono for labels and prices, Inter for reading.',
    result: 'The site is live, with the full menu, prices, opening hours and directions on one page.',
  },
  {
    id: 'bimacme-website',
    title: 'Bimacme website',
    kind: 'Websites',
    discipline: 'Website',
    client: 'Bimacme Engineering Services',
    place: 'Pune and London',
    year: '2026',
    did: ['Website design', 'Art direction', 'Build'],
    intro: 'A website for a Pune engineering firm that sells MEP BIM coordination to contractors in the UK.',
    summary:
      'Website for Bimacme, a Pune MEP BIM firm working with UK contractors: fifteen services, London project stories and a blog. Designed and built by Tumul Thakur.',
    seoTitle: 'Bimacme engineering website design | Tumul Thakur, Pune',
    cover: '/covers/bimacme-website.jpg',
    coverAlt: 'Bimacme website home screen: MEP BIM coordination and modelling services for UK contractors',
    hero: { k: 'bimacme-website/hero', alt: 'Bimacme website home screen: MEP BIM Coordination and Modelling Services for UK Contractors' },
    liveUrl: 'https://bimacme.com',
    brief: [
      'Bimacme models the ducts, pipes and cables inside a building so they don’t clash when they get built. The team is in Pune. The people who hire them are MEP directors and BIM managers at contractors in the UK.',
      'Those buyers want to know three things quickly: which services, on which buildings, and whether this team can be trusted with their drawings. The site answers them in that order.',
    ],
    chapters: [
      {
        title: 'Fifteen services you can scan',
        text: [
          'The service list was long and full of trade terms. I split it into core services and MEP trades, and gave each one a plain line that says what the contractor gets.',
        ],
        layout: 'wide',
        pictures: [{ k: 'bimacme-website/services', alt: 'The services section of the Bimacme website' }],
      },
      {
        title: 'Real buildings, full screen',
        text: [
          'A company that works on models is hard to photograph, so the finished buildings do the talking. Each project fills the screen, with its location and scope next to it.',
          'Manor Road is a villa in London. The Portal is a 36-storey tower with 350 apartments. There is also an aparthotel, and Belgrave Village, 438 homes in Birmingham.',
        ],
        layout: 'three',
        pictures: [
          { k: 'bimacme-website/manor-road', alt: 'Manor Road, London, on the Bimacme website', caption: 'Manor Road, London' },
          { k: 'bimacme-website/portal', alt: 'The Portal, London, on the Bimacme website', caption: 'The Portal, London' },
          { k: 'bimacme-website/aparthotel', alt: 'UK aparthotel project on the Bimacme website', caption: 'Aparthotel, UK' },
        ],
      },
      {
        title: 'Reasons to trust the drawings',
        text: [
          'Client logos and quotes from UK engineers come straight after the projects. The blog answers what contractors type into Google, from RIBA stages to shop drawings.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'bimacme-website/clients', alt: 'Client logos on the Bimacme website' },
          { k: 'bimacme-website/why', alt: 'Why contractors work with Bimacme' },
          { k: 'bimacme-website/blog', alt: 'The Bimacme blog' },
          { k: 'bimacme-website/close', alt: 'Closing section with a button to book a meeting' },
        ],
      },
      {
        title: 'On a phone',
        text: ['A site manager is more likely to open this on site than at a desk. The project panels turn into tall cards and the meeting button stays close.'],
        layout: 'phones',
        pictures: [
          { k: 'bimacme-website/phone-hero', alt: 'Bimacme home screen on a phone' },
          { k: 'bimacme-website/phone-services', alt: 'Bimacme services on a phone' },
          { k: 'bimacme-website/phone-project', alt: 'A Bimacme project on a phone' },
          { k: 'bimacme-website/phone-blog', alt: 'The Bimacme blog on a phone' },
        ],
      },
    ],
    colours: [
      { name: 'Navy', hex: '#081433', use: 'Header, footer and project panels' },
      { name: 'Datum blue', hex: '#3D7FE2', use: 'Links and the mark' },
      { name: 'Mist', hex: '#E8F1F6', use: 'Section backgrounds' },
      { name: 'Paper', hex: '#F5F9FB', use: 'Page background' },
    ],
    type: 'Switzer for headings and text, Newsreader for quotes and figures.',
    result: 'The site is live at bimacme.com and carries the identity I designed for the company, from the split-A mark to the navy.',
  },
  {
    id: 'mi-cocina',
    title: 'Mi Cocina',
    kind: 'Websites',
    discipline: 'Website',
    client: 'Mi Cocina, Mexican restaurant and bar',
    place: 'Baner, Pune',
    year: '2026',
    did: ['Website design', 'Art direction', 'Build'],
    intro: 'A website for a Mexican restaurant in Baner that shows the food, helps you find the door and gets you to book a table.',
    summary:
      'Website for Mi Cocina, a Mexican restaurant and bar in Baner, Pune: table booking, a menu by course, events and an illustrated map. By Tumul Thakur.',
    seoTitle: 'Mi Cocina restaurant website, Baner, Pune | Tumul Thakur',
    cover: '/covers/mi-cocina.jpg',
    coverAlt: 'Mi Cocina website home screen: Your neighbourhood Mexican kitchen in Pune',
    hero: { k: 'mi-cocina/hero', alt: 'Mi Cocina website home screen: Your neighbourhood Mexican kitchen in Pune, with food photography and papel picado bunting' },
    liveUrl: 'https://micocina.in',
    brief: [
      'Mi Cocina is a Mexican restaurant and bar off Pancard Club Road in Baner. A restaurant website has three jobs: show the food, say where it is, and take a booking.',
      'It also had to have some noise in it. The brand is green, red and marigold, and a plain white template would have felt like a different place.',
    ],
    chapters: [
      {
        title: 'Food first',
        text: [
          'The page opens on the food with a “Book a table” button beside it, under a string of papel picado, the cut-paper bunting you see at Mexican parties. Headings are set in Thesead, which has the rough edge of hand-cut lettering.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'mi-cocina/intro', alt: 'Introduction section of the Mi Cocina website' },
          { k: 'mi-cocina/party', alt: 'Join the party section on the Mi Cocina website' },
        ],
      },
      {
        title: 'A menu in the order you eat it',
        text: ['The menu is grouped by course: chips and dips, entrantes, ensaladas, tacos, mains, desserts, then bebidas. Each group is one big tap target.'],
        layout: 'wide',
        pictures: [{ k: 'mi-cocina/menu', alt: 'The Mi Cocina menu grouped by course' }],
      },
      {
        title: 'A map you can follow',
        text: [
          'The restaurant sits off the main road. Instead of only dropping in a Google map, I made an illustrated one with three steps from the main road to the door.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'mi-cocina/map', alt: 'Illustrated map with three steps to find Mi Cocina off Pancard Club Road' },
          { k: 'mi-cocina/hello', alt: 'What guests say about Mi Cocina, taken from Google reviews' },
        ],
      },
      {
        title: 'On a phone',
        text: ['Booking, menu and map are the three things people need when they are already hungry, so they come first on a small screen.'],
        layout: 'phones',
        pictures: [
          { k: 'mi-cocina/phone-hero', alt: 'Mi Cocina home screen on a phone' },
          { k: 'mi-cocina/phone-menu', alt: 'Mi Cocina menu on a phone' },
          { k: 'mi-cocina/phone-map', alt: 'Mi Cocina map on a phone' },
          { k: 'mi-cocina/phone-hello', alt: 'Mi Cocina guest reviews on a phone' },
        ],
      },
    ],
    colours: [
      { name: 'Cocina green', hex: '#114921', use: 'Page background' },
      { name: 'Chilli red', hex: '#B93423', use: 'Feature panels' },
      { name: 'Marigold', hex: '#FEB640', use: 'Headings and buttons' },
      { name: 'Masa cream', hex: '#F6EAD3', use: 'Text' },
    ],
    type: 'Thesead for headings, Nunito Sans for reading.',
    result: 'The site is live at micocina.in. I also designed the restaurant’s 2027 wall calendar, which has its own page here.',
  },
  {
    id: 'krisala-hiranandani',
    title: 'Krisala × Hiranandani',
    kind: 'Social and video',
    discipline: 'Launch campaign',
    client: 'Krisala Developers and Hiranandani Communities',
    place: 'North Hinjawadi, Pune',
    agency: 'Bandish Studios',
    year: '2025',
    did: ['On-screen film graphics', 'Social media campaign', 'Motion graphics'],
    intro: '“Ideas in White”: on-screen graphics for a township launch film, and the eleven-post social campaign around it.',
    summary:
      'Launch campaign for the Krisala × Hiranandani township in North Hinjawadi, Pune: on-screen graphics for the film and eleven social posts, with Bandish Studios.',
    seoTitle: 'Krisala × Hiranandani township launch campaign | Tumul Thakur',
    cover: '/covers/krisala-hiranandani.jpg',
    coverAlt: 'Ideas in White title card from the Krisala and Hiranandani launch film',
    hero: { k: 'krisala/film', alt: 'Ideas in White, the title card of the Krisala × Hiranandani launch film' },
    brief: [
      'Krisala and Hiranandani were launching a township in North Hinjawadi. The launch film had two leaders speaking about the vision behind it, and a lot of facts to get across.',
      'I worked on this at Bandish Studios. My part was the graphics on screen and the social posts that ran around the film.',
    ],
    chapters: [
      {
        title: 'The film',
        text: [
          'The graphics had one rule: arrive, say one thing, leave. Big numbers sit next to the person speaking and never over their face. Section titles are short words, lit like part of the set.',
        ],
        films: [
          {
            youtube: 'Y8ilDKs7T4w',
            poster: 'krisala/film',
            title: 'Ideas in White',
            text: 'The vision behind the Krisala × Hiranandani township. Published on the Krisala Developers channel.',
            length: 'Film',
          },
        ],
      },
      {
        title: 'Towers after dark',
        text: ['The first posts were teasers: black and gold, the outline of a tower and very little text. These three ran as reels.'],
        layout: 'three',
        pictures: [
          { k: 'krisala/post-01', alt: 'Krisala × Hiranandani teaser reel of a tower at night' },
          { k: 'krisala/post-02', alt: 'Krisala × Hiranandani teaser reel, tower detail' },
          { k: 'krisala/post-03', alt: 'Krisala × Hiranandani teaser reel, tower and sky' },
        ],
      },
      {
        title: 'Eleven posts, June to August 2025',
        text: [
          'After the teasers came gold line drawings of the buildings, then the green of the hills around the site, and last the poster for the film. Four of them are here. Click one to see it larger.',
        ],
        layout: 'gallery',
        pictures: [
          { k: 'krisala/post-08', alt: 'Gold line drawing of the township on black' },
          { k: 'krisala/post-09', alt: 'Large type over green hills' },
          { k: 'krisala/post-10', alt: 'Large type over green hills, second in the set' },
          { k: 'krisala/post-11', alt: 'Ideas in White poster with the leadership of both companies' },
        ],
      },
    ],
    result: 'The film is on the Krisala Developers channel, and the eleven posts passed 1,00,000 organic impressions.',
  },
  {
    id: 'tellerra-agri',
    title: 'Tellerra Agri',
    kind: 'Branding',
    discipline: 'Brand identity',
    client: 'Tellerra Agri Pvt. Ltd.',
    year: '2026',
    did: ['Logo', 'Brand guidelines', 'Icons and layouts', 'Stationery, packaging and workwear', 'Brand film'],
    intro: 'A logo, a 66-page brand book and a film for a company that sells seeds, plants and farm supplies, in English and Marathi.',
    summary:
      'Logo, brand guidelines and a brand film for Tellerra Agri: rules in English and Marathi, eight colours, icons, packaging and workwear, by Tumul Thakur.',
    seoTitle: 'Tellerra Agri logo and brand identity | Tumul Thakur, brand designer in Pune',
    cover: '/covers/tellerra-agri.jpg',
    coverAlt: 'Tellerra Agri business cards, one side in English and one in Marathi',
    hero: { k: 'tellerra/card', alt: 'Tellerra Agri business cards in dark green, one side in English and one in Marathi' },
    card: { k: 'tellerra/shirt', alt: 'Farm worker in a dark green shirt with the Tellerra tree symbol on the back' },
    brief: [
      'Tellerra sells seeds, crop solutions, nursery supplies and other things farmers need. The name joins Tellus, the Roman goddess of the Earth, and Terra, which means earth.',
      'The brand has to work on a seed bag, a shirt in a field and a slide in a boardroom, and it has to work in two languages. So the job was a logo that holds up on all of them, and a book of rules that printers, distributors and new staff can follow without asking.',
    ],
    chapters: [
      {
        title: 'A tree cut out of a plot of land',
        text: [
          'The symbol is a rounded plot of ground with a tree cut from it, so whatever is behind the logo shows through the tree.',
          'The book measures it all from one unit, the height of the small line under the name. It also says which colour of logo goes on which background, so nobody has to guess.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'tellerra/logo-variations', alt: 'Four versions of the Tellerra logo: horizontal, stacked, symbol and wordmark' },
          { k: 'tellerra/logo-construction', alt: 'Construction drawing of the Tellerra logo with measured units' },
          { k: 'tellerra/name', alt: 'Guidelines page explaining the name: Tellus plus Terra' },
          { k: 'tellerra/logo-matrix', alt: 'Chart showing which logo colour works on which background' },
        ],
      },
      {
        title: 'The same brand in Marathi',
        text: ['The Marathi logo follows the same rules as the English one, and Marathi text has its own typeface. Where both are needed, each gets its own space: English on one side of a business card, Marathi on the other.'],
        layout: 'pair',
        pictures: [
          { k: 'tellerra/logo-marathi', alt: 'Tellerra logo in Marathi, stacked and horizontal' },
          { k: 'tellerra/type-khand', alt: 'Khand, the Marathi typeface used by Tellerra' },
        ],
      },
      {
        title: 'Land, drawn as lines',
        text: ['Contour lines are how a map shows the shape of the ground, so they became the pattern. The icons are drawn the same way: a heavy outline, a fine line inside it and a dashed line at the centre.'],
        layout: 'pair',
        pictures: [
          { k: 'tellerra/visual-pattern', alt: 'Contour line pattern on dark green' },
          { k: 'tellerra/visual-icons', alt: 'Eight line icons: seeds, plants, crop solutions, nursery supplies, inputs, partnerships, land and harvest' },
        ],
      },
      {
        title: 'In the field',
        text: ['Seed bags, crates, a tote and what people wear to work. These are mock-ups from the book.'],
        layout: 'three',
        pictures: [
          { k: 'tellerra/packaging', alt: 'Tellerra bags of millet, paddy and rajma' },
          { k: 'tellerra/shirt', alt: 'Farm worker in a dark green Tellerra shirt' },
          { k: 'tellerra/cap', alt: 'Dark green Tellerra cap on a crate of lemons' },
          { k: 'tellerra/crate', alt: 'Dark green Tellerra produce crates' },
          { k: 'tellerra/tote', alt: 'Tellerra tote bag with contour lines, full of vegetables' },
          { k: 'tellerra/pin', alt: 'Tellerra enamel pin on a green jacket' },
        ],
      },
      {
        title: 'The film',
        text: ['Thirty-nine seconds that take the logo, colours and pattern from the book and show how they fit together.'],
        films: [{ src: '/video/tellerra-brand-film.mp4', poster: 'tellerra/film', title: 'Tellerra brand film', text: 'From a field to a logo, and back to the field.', length: '0:39' }],
      },
    ],
    colours: [
      { name: 'Deep Forest', hex: '#153116', use: 'Logo and text' },
      { name: 'Forest Green', hex: '#244C35', use: 'Large areas' },
      { name: 'Leaf Green', hex: '#78945B', use: 'Nature, growth' },
      { name: 'Earth Gold', hex: '#D5B66A', use: 'Small details' },
      { name: 'Terracotta', hex: '#92411C', use: 'Worked soil' },
      { name: 'Deep Navy', hex: '#192D45', use: 'Formal papers' },
      { name: 'Natural Beige', hex: '#EDE9DC', use: 'Quiet pages' },
      { name: 'Cream', hex: '#FCF7EF', use: 'Background' },
    ],
    type: 'General Sans for English and Khand for Marathi. Both are plain and sturdy, so a page with two languages still looks like one brand.',
    result: 'A logo, a 66-page book and a film that everyone who works with Tellerra can use.',
  },
  {
    id: 'mi-cocina-calendar',
    title: 'Mi Cocina 2027 calendar',
    kind: 'Print',
    discipline: 'Wall calendar',
    client: 'Mi Cocina, Mexican restaurant and bar',
    place: 'Baner, Pune',
    year: '2026',
    did: ['Concept', 'Art direction', 'Illustrated layouts', 'Print files'],
    intro: 'An A3 wall calendar where every month is built out of something from a Mexican kitchen or a Mexican party.',
    summary:
      'A3 wall calendar for Mi Cocina, a Mexican restaurant in Baner, Pune. Twelve months made of churros, lotería cards, corn and a piñata. By Tumul Thakur.',
    seoTitle: 'Mi Cocina 2027 wall calendar design | Tumul Thakur, Pune',
    cover: '/covers/mi-cocina-calendar.jpg',
    coverAlt: 'Mi Cocina 2027 calendars fanned out, cover in front',
    card: { k: 'calendar/thumb', alt: 'Mi Cocina 2027 calendars fanned out, with the chilli sun cover in front of June and August' },
    hero: { k: 'calendar/mock-wall', alt: 'Mock-up of the Mi Cocina 2027 wall calendar hanging on a sunlit wall, cover showing a sun made of chillies, tacos and avocados' },
    brief: [
      'Most restaurant calendars are a food photo on top and a grid of dates below.',
      'I wanted the dates themselves to be the picture. So there is no grid on any page: in February the numbers are churros, in April they are ice cubes in a margarita.',
    ],
    chapters: [
      {
        title: 'The date grid, twelve ways',
        text: [
          'Each month started with one question: what in this kitchen already comes in rows? Bunting does. So do corn kernels, salsa bowls and lotería cards.',
          'The object changes every month. The lettering, the grain and the five colours don’t, so it still reads as one set.',
        ],
        layout: 'wide',
        pictures: [{ k: 'calendar/mock-row', alt: 'Mock-up of January, September and November hanging side by side' }],
      },
      {
        title: 'Two sets of festivals',
        text: [
          'It is a Mexican restaurant in Pune, so the calendar follows both. Makar Sankranti, Gudi Padwa, Ganesh Chaturthi and Diwali share the year with Cinco de Mayo, Mexican Independence Day and Día de Muertos.',
          'October is marigold garlands because both countries use them, for Diwali and for the ofrenda.',
        ],
        layout: 'wide',
        pictures: [{ k: 'calendar/mock-table', alt: 'Mock-up of six calendar pages laid out on a green table' }],
      },
      {
        title: 'All fourteen pages',
        text: ['The full artwork, cover to back. Click a page to see it larger.'],
        layout: 'gallery',
        pictures: [
          { k: 'calendar/00-cover', alt: 'Cover: a sun of chillies, tacos, avocados and limes around 2027', caption: 'Cover, a sun made of chillies and tacos' },
          { k: 'calendar/01-january', alt: 'January: dates cut into papel picado bunting', caption: 'January, papel picado' },
          { k: 'calendar/02-february', alt: 'February: dates shaped from churros, with a bowl of chocolate', caption: 'February, churros and chocolate' },
          { k: 'calendar/03-march', alt: 'March: dates on slices of onion, tomato and avocado falling into a taco', caption: 'March, taco fillings' },
          { k: 'calendar/04-april', alt: 'April: dates on ice cubes in a margarita glass', caption: 'April, ice in a margarita' },
          { k: 'calendar/05-may', alt: 'May: dates on the skin of a pineapple', caption: 'May, a pineapple' },
          { k: 'calendar/06-june', alt: 'June: dates in bowls of salsa on a tiled table', caption: 'June, salsa bowls' },
          { k: 'calendar/07-july', alt: 'July: dates on kernels of corn', caption: 'July, a corn cob' },
          { k: 'calendar/08-august', alt: 'August: dates on prickly pear cactus pads', caption: 'August, prickly pear' },
          { k: 'calendar/09-september', alt: 'September: dates as lotería cards', caption: 'September, lotería cards' },
          { k: 'calendar/10-october', alt: 'October: dates on marigold garlands', caption: 'October, marigold garlands' },
          { k: 'calendar/11-november', alt: 'November: dates on sugar skulls on the shelves of an ofrenda', caption: 'November, sugar skulls' },
          { k: 'calendar/12-december', alt: 'December: dates wrapped around a piñata', caption: 'December, a piñata' },
          { k: 'calendar/13-back-page', alt: 'Back page with a QR code to the menu and the restaurant’s address', caption: 'Back page, scan for the menu' },
        ],
      },
    ],
    colours: [
      { name: 'Chilli red', hex: '#C23D1B', use: 'Backgrounds and weekends' },
      { name: 'Cocina green', hex: '#114921', use: 'Backgrounds' },
      { name: 'Marigold', hex: '#FEB640', use: 'Month names' },
      { name: 'Masa cream', hex: '#EFE3CB', use: 'Paper and small type' },
      { name: 'Mole brown', hex: '#2E0F08', use: 'Shadows and dates' },
    ],
    type: 'Thesead for everything, the same letters as the restaurant’s website.',
    result: 'Fourteen A3 pages, prepared at 300 dpi with 3 mm bleed for double-sided printing. The hanging shots here are mock-ups made from the print artwork.',
  },
  {
    id: 'bimacme-videos',
    title: 'Bimacme videos',
    kind: 'Social and video',
    discipline: 'LinkedIn videos',
    client: 'Bimacme Engineering Services',
    place: 'Pune and London',
    year: '2026',
    did: ['Video editing', 'Motion graphics', 'Captions', 'Brand on screen'],
    intro: 'A running series of LinkedIn videos that explain building coordination to people who already know the subject.',
    summary:
      'LinkedIn videos for Bimacme, a Pune MEP BIM firm: talking-head edits with motion graphics that explain clashes, shop drawings and fire strategy.',
    seoTitle: 'Bimacme LinkedIn videos and motion graphics | Tumul Thakur',
    cover: '/covers/bimacme-videos.jpg',
    coverAlt: 'Six frames from Bimacme LinkedIn videos',
    card: { k: 'bimacme-videos/card', alt: 'Six frames from Bimacme LinkedIn videos' },
    hero: { k: 'bimacme-videos/beyond-clash-reports', alt: 'Frame from a Bimacme video: One clash. Everything waits. A schedule animates beside the speaker' },
    brief: [
      'Bimacme’s buyers are engineers on LinkedIn. They can tell in ten seconds if a video about BIM was made by someone who doesn’t follow it.',
      'The footage is simple: the founder or an engineer talking to camera in the office. I edit it, caption it, and draw the thing they are describing next to them while they describe it.',
    ],
    chapters: [
      {
        title: 'Explaining one problem at a time',
        text: [
          'Each video takes one thing that goes wrong on site. If the speaker says a duct has to sit 50 mm from a wall, you see the wall, the duct and the 50 mm.',
          'Everything on screen uses the brand: the navy, the datum blue, the split-A as a wipe between scenes. Captions stay on, because a lot of people watch LinkedIn without sound.',
        ],
        films: [
          {
            src: '/video/bimacme-beyond-clash-reports.mp4',
            poster: 'bimacme-videos/beyond-clash-reports',
            title: 'Beyond clash reports',
            text: 'A sprinkler ends up where the ceiling light should go. The video follows what that one clash does to the week.',
            length: '1:38',
          },
          {
            src: '/video/bimacme-fire-strategy.mp4',
            poster: 'bimacme-videos/fire-strategy',
            title: 'When the fire strategy changed',
            text: 'A finished project is reviewed again, the walls change, and every hole in them has to follow.',
            length: '1:33',
          },
          {
            src: '/video/bimacme-shop-drawings.mp4',
            poster: 'bimacme-videos/shop-drawings',
            title: 'Shop drawings you can build from',
            text: 'Why a drawing can be approved and still not work on site, and what to agree before modelling starts.',
            length: '1:26',
          },
          {
            src: '/video/bimacme-five-steps.mp4',
            poster: 'bimacme-videos/five-steps',
            title: 'Five steps to start a project',
            text: 'What happens between signing with Bimacme and the first model, from scope to kickoff.',
            length: '1:20',
          },
        ],
      },
      {
        title: 'The company on film',
        text: ['A longer introduction to the company, and a short showreel I made for the new identity.'],
        films: [
          {
            src: '/video/bimacme-company-film.mp4',
            poster: 'bimacme-videos/company-film',
            title: 'Company film',
            text: 'Who Bimacme is, how the team works and where it fits on a UK project.',
            length: '2:01',
          },
          {
            src: '/video/bimacme-brand-showreel.mp4',
            poster: 'bimacme-videos/brand-showreel',
            title: 'Brand showreel',
            text: 'The mark, colours, type and applications in fifteen seconds, sized for the feed.',
            length: '0:15',
            portrait: true,
          },
        ],
      },
      {
        title: 'Case studies on YouTube',
        text: ['Three longer films about how the team works, for people who want more than a feed post.'],
        films: [
          { youtube: 'O6aeSKlZiJE', title: 'Advanced builder’s work coordination', text: 'Planning the holes in walls and slabs before the concrete is poured.', length: 'YouTube' },
          { youtube: 'tg9CZbdCrHY', title: 'Constructible or just clash-free?', text: 'A model can have no clashes and still be impossible to build.', length: 'YouTube' },
          { youtube: 'RuLSCmYYwkQ', title: 'Engineering tomorrow', text: 'How Bimacme approaches MEP and BIM work.', length: 'YouTube' },
        ],
      },
    ],
    result: 'An ongoing job. These are a selection from the videos I have edited for Bimacme through 2026.',
  },
  {
    id: 'bimacme',
    title: 'Bimacme identity',
    kind: 'Branding',
    discipline: 'Brand identity',
    client: 'Bimacme Engineering Services',
    place: 'Pune and London',
    year: '2026',
    did: ['Logo', 'Visual identity', 'Stationery', 'Brand guidelines'],
    intro: 'A new identity for an engineering firm: a letter A split in two, and the gap in the middle is the point.',
    summary:
      'Brand identity for Bimacme, a Pune MEP BIM firm: a split-A mark, navy palette, stationery, ID cards and site gear. Designed by Tumul Thakur.',
    seoTitle: 'Bimacme brand identity and logo design | Tumul Thakur, Pune',
    cover: '/covers/bimacme.jpg',
    coverAlt: 'Bimacme business cards in navy, blue and white',
    card: { k: 'bimacme/thumb', alt: 'Rows of Bimacme business cards in navy, blue and white' },
    hero: { k: 'bimacme/mock-folder', alt: 'Bimacme presentation folders in navy and white' },
    brief: [
      'Bimacme coordinates building services. It works out how ducts, pipes and cables pass each other in the space above a ceiling before anyone cuts metal.',
      'Most companies in this field use a blue cube or a wireframe building. Bimacme needed to look exact and senior to engineers in the UK, and like itself.',
    ],
    chapters: [
      {
        title: 'The split A',
        text: [
          'The A in the middle of the name is made of two shapes that lean on each other without touching. The gap is the job: finding the space for things to pass through.',
          'It works as the letter in the wordmark, and alone as an app icon or a stamp on a drawing.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'bimacme/03', alt: 'Construction of the Bimacme split-A mark' },
          { k: 'bimacme/04', alt: 'Anatomy of the Bimacme logo' },
          { k: 'bimacme/01', alt: 'The Bimacme logo' },
          { k: 'bimacme/11', alt: 'The Bimacme mark as a browser icon' },
        ],
      },
      {
        title: 'Mostly navy',
        text: ['Navy does most of the work, because drawings and spreadsheets are already bright enough. The lighter blue is saved for the mark and for things you can click.'],
        layout: 'pair',
        pictures: [
          { k: 'bimacme/05', alt: 'The Bimacme colour palette' },
          { k: 'bimacme/06', alt: 'The Bimacme typefaces, Effra and Switzer' },
        ],
      },
      {
        title: 'On paper and on site',
        text: ['Folders and envelopes for the office, ID cards for the team, and helmets and vests for site visits.'],
        layout: 'three',
        pictures: [
          { k: 'bimacme/mock-envelope', alt: 'Bimacme envelopes in navy and white' },
          { k: 'bimacme/12', alt: 'Bimacme safety vest and helmet' },
          { k: 'bimacme/09', alt: 'Bimacme employee ID card on a blue lanyard' },
        ],
      },
    ],
    colours: [
      { name: 'Marine navy', hex: '#0C1D49', use: 'Main colour' },
      { name: 'Datum blue', hex: '#3D7FE2', use: 'The mark and links' },
      { name: 'Blue charcoal', hex: '#010F1C', use: 'Dark backgrounds' },
      { name: 'Chrome white', hex: '#E8F1F6', use: 'Light backgrounds' },
    ],
    type: 'Effra for headings, Switzer for text.',
    result: 'The identity now runs through everything else I make for Bimacme: the website, the LinkedIn videos and the case study films.',
  },
  {
    id: 'sangreen-logistics',
    title: 'Sangreen Logistics',
    kind: 'Branding',
    discipline: 'Brand guidelines',
    client: 'Sangreen Logistics Pvt. Ltd.',
    agency: 'Bandish Studios',
    year: '2025',
    did: ['Brand guidelines', 'Stationery', 'Uniforms and merchandise'],
    intro: 'A 26-section rulebook for a freight and warehousing company, written so a printer can follow it without calling anyone.',
    summary:
      'A 26-section brand guidelines book for Sangreen Logistics: logo rules, Rubik type, stationery sizes, ID cards, caps and uniforms. With Bandish Studios.',
    seoTitle: 'Sangreen Logistics brand guidelines design | Tumul Thakur, Pune',
    cover: '/covers/sangreen-logistics.jpg',
    coverAlt: 'Sangreen Logistics letterhead and business cards',
    hero: { k: 'sangreen/cover', alt: 'Cover of the Sangreen Logistics brand guidelines' },
    card: { k: 'sangreen/thumb', alt: 'Sangreen Logistics letterhead and business cards on blue' },
    brief: [
      'Sangreen Logistics moves freight and runs warehouses. A company like that gets its name printed by a lot of people it has never met: card printers, uniform makers, sign shops.',
      'I made this at Bandish Studios. The aim was one book any of them could open, find their page and get it right.',
    ],
    chapters: [
      {
        title: 'The logo, with no guesswork',
        text: [
          'The first half is about the mark: how it is built, how much space it needs, how small it can go, and what not to do to it. Clear space is measured in pieces of the logo, so nobody needs a ruler.',
        ],
        layout: 'pair',
        pictures: [
          { k: 'sangreen/logo', alt: 'Sangreen Logistics primary logo' },
          { k: 'sangreen/grid', alt: 'Construction grid of the Sangreen Logistics logo' },
          { k: 'sangreen/clear-space', alt: 'Clear space rules for the Sangreen Logistics logo' },
          { k: 'sangreen/misuse', alt: 'Examples of incorrect use of the logo' },
        ],
      },
      {
        title: 'Exact sizes for the printer',
        text: ['Every piece of stationery has a drawing with measurements, then a picture of the finished thing. Business cards are 3.5 × 2 inches, and there are two sizes of envelope.'],
        layout: 'pair',
        pictures: [
          { k: 'sangreen/card-spec', alt: 'Measured drawing of the business card' },
          { k: 'sangreen/card', alt: 'Finished Sangreen Logistics business cards' },
          { k: 'sangreen/letterhead-spec', alt: 'Measured drawing of the letterhead' },
          { k: 'sangreen/letterhead', alt: 'Finished Sangreen Logistics letterhead' },
        ],
      },
      {
        title: 'What people wear and carry',
        text: ['ID cards, folders, caps and polos, with notes on where the logo goes on each one.'],
        layout: 'three',
        pictures: [
          { k: 'sangreen/id-card', alt: 'Sangreen Logistics ID card on a blue lanyard' },
          { k: 'sangreen/cap', alt: 'White and blue Sangreen Logistics cap' },
          { k: 'sangreen/folder', alt: 'Sangreen Logistics presentation folder' },
        ],
      },
    ],
    colours: [
      { name: 'Dusk blue', hex: '#274482', use: 'Main colour' },
      { name: 'Forest green', hex: '#459652', use: 'Second colour' },
      { name: 'White', hex: '#FFFFFF', use: 'Backgrounds' },
    ],
    type: 'Rubik, from Light to Black.',
    result: 'A 26-section guidelines book covering the logo, colour, type, stationery, ID cards, uniforms and gifts.',
  },
  {
    id: 'sangreen-future-renewables',
    title: 'Sangreen Renewables',
    kind: 'Branding',
    discipline: 'Brand and office graphics',
    client: 'Sangreen Future Renewables',
    agency: 'Bandish Studios',
    year: '2025',
    did: ['Brand guidelines', 'Office wall graphics', 'Brochure', 'Exhibition stand'],
    intro: 'Guidelines, a brochure, office walls and an exhibition stand for a company that builds wind and solar farms.',
    summary:
      'Brand guidelines, office wall graphics, a brochure and an exhibition stand for Sangreen Future Renewables, a wind and solar company. With Bandish Studios.',
    seoTitle: 'Sangreen Renewables brand and office graphics | Tumul Thakur',
    cover: '/covers/sangreen-future-renewables.jpg',
    coverAlt: 'Sangreen Future Renewables cards and badges on teal',
    card: { k: 'renewables/thumb', alt: 'Sangreen Future Renewables business cards and badges on teal' },
    hero: { k: 'renewables/stand', alt: '3D render of the Sangreen Future Renewables exhibition stand' },
    brief: [
      'Sangreen Future Renewables does the civil, electrical and mechanical work around wind turbines and solar panels. The brand had to work on a business card and across a whole office wall.',
      'I made this at Bandish Studios.',
    ],
    chapters: [
      {
        title: 'Walls that say what the company does',
        text: [
          'I designed the graphics over photos of the real rooms while the office was still being fitted out. Turbines run the length of a wall, and a line of type follows you down the corridor: “Winds of change bring power.”',
        ],
        layout: 'pair',
        pictures: [
          { k: 'renewables/corridor', alt: 'Corridor graphic reading Winds of change bring power' },
          { k: 'renewables/mission-wall', alt: 'Mission and vision wall panels' },
          { k: 'renewables/quote-wall', alt: 'Wall graphic with a quote beside a screen' },
          { k: 'renewables/turbine-wall', alt: 'Wind turbine wall graphic for the Sangreen Future Renewables office' },
        ],
      },
      {
        title: 'An exhibition stand',
        text: ['The same turbines and sea green, built up as a stand with a meeting area inside. Shown here as a 3D render.'],
        pictures: [
          { k: 'renewables/stand-2', alt: '3D render of the exhibition stand from another side' },
        ],
      },
      {
        title: 'The rules behind it',
        text: ['The guidelines set out how the symbol is drawn, how small it can go, the two colours and the typeface, then apply them to cards, letters, ID cards and a brochure.'],
        layout: 'pair',
        pictures: [
          { k: 'renewables/construction', alt: 'Construction of the Sangreen Future Renewables symbol' },
          { k: 'renewables/palette', alt: 'Sangreen Future Renewables colours' },
          { k: 'renewables/cards', alt: 'Sangreen Future Renewables business cards' },
          { k: 'renewables/brochure', alt: 'Sangreen Future Renewables brochure' },
        ],
      },
    ],
    colours: [
      { name: 'Sea green', hex: '#3FACA2', use: 'Main colour' },
      { name: 'Light grey', hex: '#D9D9D9', use: 'Backgrounds and tints' },
    ],
    type: 'Rubik, all the way through.',
    result: 'A guidelines book, a brochure, stationery, a set of wall graphics for the office and an exhibition stand design.',
  },
  {
    id: 'sidhivinayak-precast',
    title: 'Siddhivinayak Precast',
    kind: 'Branding',
    discipline: 'Brand kit',
    client: 'Siddhivinayak Precast Pipes',
    agency: 'Bandish Studios',
    year: '2024',
    did: ['Brand kit', 'Stationery'],
    intro: 'A brand kit for a maker of concrete pipes: an infinity mark, bright orange, and stationery that looks as solid as the product.',
    summary:
      'Brand kit for Siddhivinayak Precast, a maker of concrete pipes: an infinity mark, orange and slate, Ubuntu type and stationery. With Bandish Studios.',
    seoTitle: 'Siddhivinayak Precast brand kit | Tumul Thakur, Pune',
    cover: '/covers/sidhivinayak-precast.jpg',
    coverAlt: 'Siddhivinayak Precast cards on concrete steps',
    hero: { k: 'siddhivinayak/cover', alt: 'Cover of the Siddhivinayak Precast brand kit' },
    card: { k: 'siddhivinayak/thumb', alt: 'Siddhivinayak Precast cards in white, orange and teal on concrete steps' },
    brief: [
      'Siddhivinayak makes precast concrete pipes and drainage for civil projects. Its paperwork goes to contractors and government offices, so it has to look steady and be easy to read.',
      'I made this at Bandish Studios: a compact kit the company could use straight away.',
    ],
    chapters: [
      {
        title: 'A mark that doesn’t end',
        text: ['The infinity symbol stands for pipes that keep going and last. The orange is as easy to spot as safety gear, and the slate sits close to wet concrete.'],
        layout: 'pair',
        pictures: [
          { k: 'siddhivinayak/logo', alt: 'The Siddhivinayak Precast infinity mark' },
          { k: 'siddhivinayak/palette', alt: 'The Siddhivinayak Precast colours' },
          { k: 'siddhivinayak/type', alt: 'Ubuntu, the Siddhivinayak Precast typeface' },
          { k: 'siddhivinayak/foundation', alt: 'About page from the brand kit' },
        ],
      },
      {
        title: 'Stationery',
        text: ['Business cards with a QR code, a letterhead for tenders, an A4 envelope with an orange flap, and ID cards on orange lanyards that are easy to spot on site.'],
        layout: 'pair',
        pictures: [
          { k: 'siddhivinayak/card', alt: 'Siddhivinayak Precast business cards' },
          { k: 'siddhivinayak/id-card', alt: 'Siddhivinayak Precast ID card on an orange lanyard' },
          { k: 'siddhivinayak/envelope', alt: 'Siddhivinayak Precast envelope with an orange flap' },
          { k: 'siddhivinayak/letterhead', alt: 'Siddhivinayak Precast letterhead' },
        ],
      },
    ],
    colours: [
      { name: 'Carrot orange', hex: '#EC6E2F', use: 'Main accent' },
      { name: 'Dark slate', hex: '#28585D', use: 'Main colour' },
      { name: 'Sonic silver', hex: '#737476', use: 'Secondary text' },
      { name: 'Raisin black', hex: '#231F20', use: 'Text' },
    ],
    type: 'Ubuntu, from Light to Bold.',
    result: 'Logo files, colour and type rules, and print templates for cards, letters, envelopes and ID cards.',
  },
  {
    id: 'social-media-creatives',
    title: 'Social media work',
    kind: 'Social and video',
    discipline: 'Social media',
    client: 'Butta Burger, Burgyard, Bandhan Bank, Smart Bazaar, The Central Park Hotel, Hotel Parc Estique',
    year: '2024 to 2026',
    did: ['Social media design', 'Reels and motion graphics'],
    intro: 'Posts and reels for two burger places, a bank, a supermarket chain and two hotels, each in its own voice.',
    summary:
      'Social media posts and reels by Tumul Thakur for Butta Burger, Burgyard, Bandhan Bank, Smart Bazaar and The Central Park Hotel.',
    seoTitle: 'Social media design for Butta Burger, Burgyard and Bandhan Bank | Tumul Thakur',
    cover: '/covers/social-media-creatives.jpg',
    coverAlt: 'Butta Burger and Burgyard Instagram posts laid out in rows',
    hero: { k: 'social/thumb', alt: 'Butta Burger and Burgyard Instagram posts laid out in rows' },
    brief: [
      'A bank can’t sound like a supermarket, and two burger places can’t look like each other. So every brand here has its own type, colours and way of making a joke.',
      'Butta Burger and Burgyard are my own clients, from 2026. The bank, the supermarket and the hotels are from 2024 and 2025, when I was at Bandish Studios.',
    ],
    chapters: [
      {
        title: 'Butta Burger',
        text: ['Yellow, loud and a bit silly. The burger fills the frame and the line stays short. Click a post to see it larger.'],
        layout: 'gallery',
        pictures: [
          { k: 'butta/post-3-1', alt: 'Butta Burger post: The chase is over, your burger is here. Small cartoon men pull a burger with ropes' },
          { k: 'butta/post-2-1', alt: 'Butta Burger post: Keep it simple, keep it tasty' },
          { k: 'butta/post-4-1', alt: 'Butta Burger post: This is your sign to try our burgers' },
          { k: 'butta/nov-3', alt: 'Butta Burger post with handwritten labels on each part of the burger' },
          { k: 'butta/nov-4', alt: 'Butta Burger post: The classic comfort burger, held in black gloves' },
          { k: 'butta/post-6-1', alt: 'Butta Burger post: Crispiest burger in town' },
          { k: 'butta/nov-2-1', alt: 'Butta Burger post: Texture of things I love, close-up of a burger' },
          { k: 'butta/nov-2-2', alt: 'Butta Burger post: Texture of things I love, close-up of cheesy fries' },
        ],
      },
      {
        title: 'Bad reviews at Butta Burger',
        text: ['A carousel of made-up one-star reviews, written as jokes. The bartender remembers your order better than your girlfriend does. Somebody missed a court date.'],
        layout: 'gallery',
        pictures: [
          { k: 'butta/nov-6', alt: 'Cover of the carousel: Bad reviews at Butta Burger' },
          { k: 'butta/nov-6-2', alt: 'Joke one-star review about a bartender who remembered the order' },
          { k: 'butta/nov-6-4', alt: 'Joke one-star review about shakes that were too good' },
          { k: 'butta/nov-6-6', alt: 'Joke one-star review about missing a court date for a burger' },
        ],
      },
      {
        title: 'Butta Burger, moving',
        text: ['Real footage from the restaurant, a student offer built as motion graphics, and a small game where you always win a burger.'],
        films: [
          { src: '/video/butta-burger-reel.mp4', poster: 'butta/reel', title: 'I look good', text: 'A fast reel cut from footage shot at the restaurant.', length: '0:22', portrait: true },
          { src: '/video/butta-burger-student-deal.mp4', poster: 'butta/student-deal', title: 'Student deal', text: 'The offer, drawn and animated.', length: '0:24', portrait: true },
          { src: '/video/butta-burger-game.mp4', poster: 'butta/game', title: 'Start game', text: 'A pixel game where the burger is the prize.', length: '0:18', portrait: true },
        ],
      },
      {
        title: 'Burgyard',
        text: ['Burgyard is red, black and run by a raccoon. In this carousel he gets closer to your fries with every swipe, until they’re gone.'],
        layout: 'gallery',
        pictures: [
          { k: 'burgyard/fries-1', alt: 'Burgyard post: Who ate my fries?! Raccoon ears behind a chair' },
          { k: 'burgyard/fries-2', alt: 'Burgyard post: Come closer. The raccoon’s eyes appear' },
          { k: 'burgyard/fries-3', alt: 'Burgyard post: Closerrr. The raccoon in sunglasses eating a fry' },
          { k: 'burgyard/fries-4', alt: 'Burgyard post: Follow your hunger. The fries packet is empty' },
          { k: 'burgyard/post-02', alt: 'Burgyard post: You think you can handle the spice? A burger in red leather gloves' },
          { k: 'burgyard/post-01', alt: 'Burgyard post: Biscoff Blitz shake shown as a song in a music player' },
          { k: 'burgyard/post-04', alt: 'Burgyard post with handwritten labels on a crispy chicken burger' },
          { k: 'burgyard/post-06-2', alt: 'Burgyard post: Texture of things I love, close-up of a wrap' },
        ],
      },
      {
        title: 'The raccoon on the box',
        text: ['The same raccoon went on the takeaway box, so what turns up at your door looks like the feed you ordered from.'],
        pictures: [{ k: 'burgyard/box', alt: 'Burgyard takeaway burger box in red and black, shown from every side' }],
      },
      {
        title: 'Bandhan Bank',
        text: ['Fraud warnings, savings, festivals and awareness days. Simple illustrations and one message per post, because nobody reads a paragraph about passwords on Instagram.'],
        pictures: [
          { k: 'social/bandhan-grid', alt: 'A grid of Bandhan Bank posts' },
        ],
      },
      {
        title: 'Smart Bazaar',
        text: ['Offers with a deadline. The price is the biggest thing in the frame and the product comes second.'],
        layout: 'wide',
        pictures: [{ k: 'social/smart-bazaar', alt: 'Smart Bazaar offer posts shown on a phone' }],
      },
      {
        title: 'Two hotels',
        text: ['The Central Park Hotel and Hotel Parc Estique. Food, events and rooms, with the photography left alone and small, quiet type.'],
        layout: 'pair',
        pictures: [
          { k: 'social/central-park', alt: 'The Central Park Hotel posts shown on a phone' },
          { k: 'social/central-park-grid', alt: 'A grid of posts for The Central Park Hotel' },
          { k: 'social/parc-estique', alt: 'Hotel Parc Estique posts shown on a phone' },
          { k: 'social/bandish-grid', alt: 'A grid of posts for Bandish Studios’ own feed', caption: 'Bandish Studios’ own feed' },
        ],
      },
    ],
    result: 'The tracked posts and reels from the bank, supermarket and hotel work add up to over 300,000 likes and 90 million views.',
  },
  {
    id: 'soma-cafe',
    title: 'Soma Cafe',
    kind: 'Branding',
    discipline: 'Brand identity concept',
    client: 'Soma Cafe',
    concept: true,
    year: '2025',
    did: ['Logo and monogram', 'Signage', 'Packaging', 'Tableware'],
    intro: 'A concept for a café: one green, from the letters over the door to the bag you leave with.',
    summary:
      'Concept brand identity for a café called Soma: a script wordmark, an S monogram, shopfront lettering, stationery, packaging and tableware by Tumul Thakur.',
    seoTitle: 'Soma Cafe, a café branding concept | Tumul Thakur',
    cover: '/covers/soma-cafe.jpg',
    coverAlt: 'Soma Cafe shopfront in green with the script wordmark above the door',
    hero: { k: 'soma/storefront', alt: 'Soma Cafe shopfront in green with the script wordmark and the name in Devanagari' },
    brief: [
      'Soma is a concept project. I set the brief myself: a café that feels like it has been on the street for years. Warm, a little formal, and not another white box with a sans-serif sign.',
      'The identity needed to hold up on very different things: a shopfront, a paper bag, an apron and a plate. The images here are mock-ups.',
    ],
    chapters: [
      {
        title: 'Script and crest',
        text: ['The name is a single flowing script. Beside it sits a monogram, an S with leaves growing out of it, for places where the full name won’t fit. The shopfront also carries the name in Devanagari, सोमा.'],
        layout: 'pair',
        pictures: [
          { k: 'soma/wordmark', alt: 'Soma script wordmark and S monogram' },
          { k: 'soma/construction', alt: 'Construction of the Soma wordmark and monogram' },
          { k: 'soma/cards', alt: 'Soma Cafe business cards in green and white' },
          { k: 'soma/envelopes', alt: 'Soma Cafe envelopes' },
        ],
      },
      {
        title: 'On the table and out the door',
        text: ['One green does nearly everything. The monogram goes on plates and cups, and the script on the tote, the aprons and the board on the pavement.'],
        layout: 'three',
        pictures: [
          { k: 'soma/plate', alt: 'Pasta on a Soma Cafe plate' },
          { k: 'soma/tote', alt: 'Green Soma Cafe tote bag' },
          { k: 'soma/a-frame', alt: 'Soma Cafe pavement board with a cruffin' },
          { k: 'soma/tea', alt: 'Tea served in Soma Cafe cups' },
          { k: 'soma/cruffin', alt: 'Cruffin in a clear bag with a Soma Cafe sticker' },
          { k: 'soma/baker', alt: 'Baker in a green Soma Cafe apron' },
        ],
      },
    ],
    colours: [
      { name: 'Soma green', hex: '#485F35', use: 'Nearly everything' },
      { name: 'Cream', hex: '#FAF8F5', use: 'Paper' },
    ],
    type: 'A custom script for the name.',
    result: 'A full set of pieces for a café, from the logo drawings to signage, stationery, packaging and tableware.',
  },
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
export const KINDS: Kind[] = ['Websites', 'Branding', 'Social and video', 'Print'];
