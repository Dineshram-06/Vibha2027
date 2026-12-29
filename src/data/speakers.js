// The speakers in the spinning row, in order. Keep at least 8, so the row has no gap.
// Once a speaker is confirmed, fill in the details and add a portrait photo (3:4):
//
//   import asha from '../assets/images/speakers/asha.jpg';
//   { photo: asha, name: 'Full name', role: 'Founder, Company', session: 'Founder Panel', day: 29 },
//
// Until there is a `name`, the card shows `seat` and "To be announced".
export const speakers = [
  { seat: 'Keynote speaker', session: 'Keynote Session 1', day: 29 },
  { seat: 'Investor', session: 'Investor Panel', day: 29 },
  { seat: 'Startup founder', session: 'Founder Panel', day: 29 },
  { seat: 'Founder in conversation', session: 'Fireside Chat 1', day: 29 },
  { seat: 'Incubation mentor', session: 'Incubator Panel', day: 29 },
  { seat: 'Keynote speaker', session: 'Keynote Session 2', day: 29 },
  { seat: 'Industry expert', session: 'Corporate Panel', day: 29 },
  { seat: 'Leader in conversation', session: 'Fireside Chat 2', day: 29 },
  { seat: 'Product mentor', session: 'Masterclass 1', day: 28 },
  { seat: 'Patent mentor', session: 'Masterclass 2', day: 28 },
];
