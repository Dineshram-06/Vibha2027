// `art` names a drawing in components/Art/cardScenes.jsx.
// `inHero` sessions are the cards on the first page. `inHighlights` sessions are
// listed under Event highlights, in this order.
const sessions = [
  {
    id: 'conclave',
    title: 'Conclave',
    day: 29,
    art: 'conclave',
    inHero: true,
    inHighlights: true,
    description:
      'Panel discussions, keynote sessions, fireside chats, a product launch and MoU exchanges, all in one day.',
  },
  {
    id: 'expo',
    title: 'Startup Expo',
    day: 29,
    art: 'expo',
    inHero: true,
    inHighlights: true,
    description:
      'Meet the people behind early-stage startups. Explore their products and technologies, see demonstrations and ask how the teams developed their solutions.',
  },
  {
    id: 'hackathon',
    title: 'Hackathon finals',
    day: 28,
    art: 'hackathon',
    inHero: true,
    inHighlights: true,
    detailsLink: { href: '#hackathon', label: 'Hackathon details' },
    description:
      '30 teams from 10 colleges compete in the finals. Each team shows a working prototype, who would use it and how it works.',
  },
  {
    id: 'masterclasses',
    title: 'Masterclass',
    day: 28,
    art: 'masterclass',
    inHero: true,
    inHighlights: true,
    description:
      'Masterclass 1 is “Idea to Product” and Masterclass 2 is “Idea to Patent”. Both give students and aspiring entrepreneurs a closer look at building a startup. Speakers will be announced here.',
  },
  {
    id: 'launch',
    title: 'Startup product launch',
    shortTitle: 'Product launch',
    day: 29,
    art: 'launch',
    inHero: true,
    description:
      'See a new product unveiled at VIBHA 2027. Hear from the team about the customer need that shaped its design.',
  },
];

export const heroSessions = sessions.filter((session) => session.inHero);
export const highlights = sessions.filter((session) => session.inHighlights);

export const sessionText = (session) => `${session.day} January 2027. ${session.description}`;
