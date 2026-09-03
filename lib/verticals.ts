// Live sites per vertical. Verticals without an entry have no public site yet
// and fall back to /verticals.
export const VERTICAL_SITES: Record<string, string> = {
  'Diarch Homes': 'https://www.diarchhomes.com',
  'Diarch Buildcon': 'https://www.diarchbuildcon.com',
  'Diarch Organic': 'https://www.diarchorganic.com',
  'Diarch International': 'https://www.diarchinternational.com',
  'Diarch 360': 'https://www.diarch360.com',
  'Diarch Marketing': 'https://www.diarchmarketing.com',
  'Diarch News': 'https://www.diarchnews.com',
  'Diarch Food Court': 'https://www.diarchfoodcourt.com',
  'Kaansara Luxury Metals': 'https://kansaara.com',
  DiarchGo: 'https://www.diarchgo.com',
};

export function verticalHref(title: string): string {
  return VERTICAL_SITES[title] ?? '/verticals';
}

export function isExternal(href: string): boolean {
  return href.startsWith('http');
}
