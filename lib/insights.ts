export type Insight = {
  slug: string;
  vertical: string;
  date: string;          // display date
  datePublished: string; // ISO, for schema + sitemap
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  img: string;
  alt: string;
  body: string[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: 'diarchgo-expands-5-cities',
    vertical: 'DiarchGo',
    date: 'Jun 2026',
    datePublished: '2026-06-15',
    title: 'Quick commerce comes to Bihar: DiarchGo expands to 5 new cities',
    metaTitle: 'DiarchGo Expands to 5 New Cities Across Bihar | Diarch Group',
    metaDescription:
      "DiarchGo's hyperlocal delivery platform now reaches 5 new Bihar cities, bringing groceries and essentials to consumers' doors in under 30 minutes.",
    excerpt:
      "DiarchGo's hyperlocal delivery platform is redefining how Bihari consumers access groceries, essentials, and daily needs, in under 30 minutes.",
    img: '/images/spices4.jpg',
    alt: 'Fresh groceries and produce packed for a DiarchGo delivery in Bihar',
    body: [
      'DiarchGo, the quick commerce vertical of Diarch Group, has extended its hyperlocal delivery network to five new cities across Bihar — Muzaffarpur, Gaya, Bhagalpur, Darbhanga and Purnia — taking daily essentials to consumers in under 30 minutes.',
      'Each new city is served by a cluster of dark stores stocked with groceries, fresh produce, household essentials and personal care items, supported by a delivery fleet recruited locally. The model is built around short delivery radii and dense catchments, so orders are fulfilled from the nearest store rather than a central warehouse.',
      '"Bihar has been served last by every consumer platform built in this country. We are building the opposite: a network that starts here, hires here, and serves here first," said Ranjan Kumar Ojha, Founder and Chairman of Diarch Group.',
      'The expansion follows demand growth in Patna, where DiarchGo has been operating since launch, and adds several hundred delivery and store roles across the five cities. Further cities in Bihar and neighbouring states are planned for the next phase.',
    ],
  },
  {
    slug: 'buildcon-wins-120cr-contract',
    vertical: 'Diarch Buildcon',
    date: 'May 2026',
    datePublished: '2026-05-20',
    title: 'Diarch Buildcon wins ₹120 Cr state infrastructure contract',
    metaTitle: 'Diarch Buildcon Wins ₹120 Cr State Infrastructure Contract | Diarch Group',
    metaDescription:
      'Diarch Buildcon secures a ₹120 crore government contract spanning road infrastructure and public utility projects across three Bihar districts.',
    excerpt:
      'Government contract win spans road infrastructure and public utility projects across three districts in Bihar.',
    img: '/images/construction4.jpg',
    alt: 'Diarch Buildcon road infrastructure project site in Bihar',
    body: [
      'Diarch Buildcon, the infrastructure arm of Diarch Group, has been awarded a ₹120 crore state government contract covering road infrastructure and public utility works across three Bihar districts — Patna, Nalanda and Vaishali.',
      'The scope includes the construction and resurfacing of district and rural connector roads, associated drainage and culvert works, and public utility upgrades in the towns along each corridor. Work is scheduled in phases, with the first stretches beginning immediately after the monsoon.',
      'The award builds on Diarch Buildcon’s existing portfolio of civil construction and public works across the state, delivered alongside the group’s RCC and paints business, which supplies reinforced concrete products and specialty coatings to group and third-party projects.',
      'Diarch Buildcon is one of twelve verticals operated by Diarch Group from its Patna headquarters. More on the business at diarchbuildcon.com.',
    ],
  },
  {
    slug: 'diarch-news-network-launch',
    vertical: 'Diarch News',
    date: 'Apr 2026',
    datePublished: '2026-04-10',
    title: 'Diarch News Network launches 24/7 regional channel',
    metaTitle: 'Diarch News Network Launches 24/7 Regional Channel | Diarch Group',
    metaDescription:
      'Diarch News Network launches a 24/7 regional broadcast channel, expanding independent journalism and entertainment programming across Bihar.',
    excerpt:
      "Expanding Bihar's media landscape with independent, ground-up journalism and entertainment programming for the state and diaspora.",
    img: '/images/diarch-news-studio-broadcast.jpg',
    alt: 'Diarch News studio during a 24/7 regional broadcast',
    body: [
      'Diarch News has launched a 24-hour regional broadcast channel from its Patna studio, carrying news, current affairs and entertainment programming for audiences across Bihar, East India and the Indian diaspora.',
      'The channel runs rolling bulletins through the day alongside long-form reporting from district correspondents, with a newsroom staffed by reporters based in the districts they cover rather than in the capital alone.',
      'Entertainment and cultural programming produced with Diarch Entertainment sits alongside the news schedule, including regional formats commissioned specifically for Bihari audiences.',
      'The launch extends Diarch Group’s media, entertainment and marketing cluster, which also includes Diarch Entertainment and Diarch Marketing. More at diarchnews.com.',
    ],
  },
];

export function getInsight(slug: string): Insight | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}
