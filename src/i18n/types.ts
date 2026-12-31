type Item = { title: string; body: string };

/** Both languages must satisfy this shape, so a missing translation fails `npm run check`. */
export interface Copy {
  meta: { title: string; description: string; ogAlt: string };
  a11y: {
    skip: string;
    mainNav: string;
    footerNav: string;
    menu: string;
    home: string;
    language: string;
  };
  nav: { how: string; impact: string; about: string; cta: string };
  status: string;
  illustrative: string;
  hero: { title: string; body: string; primary: string; secondary: string; photoAlt: string };
  problem: Item & { note: string; items: Item[] };
  solution: Item & { nodes: Item[]; hub: string };
  how: Item & { steps: Item[] };
  preview: Item & { catalog: Item; event: Item; venue: Item; organizer: Item };
  resilience: Item & { photoAlt: string; items: Item[] };
  impact: Item & { points: string[]; note: string };
  business: Item & { items: Item[]; note: string };
  about: { title: string; body: string[]; founderRole: string; founderBio: string };
  pilot: Item & {
    audiences: string[];
    cta: string;
    subject: string;
    hint: string;
    pending: string;
  };
  footer: { description: string; stage: string; contact: string };
  notFound: { title: string; action: string };
}
