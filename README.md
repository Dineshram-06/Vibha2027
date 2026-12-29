# VIBHA'27 Startup Conclave website

The event website for VIBHA'27, built with React and Vite.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Runs the site and updates it as you edit       |
| `npm run build`   | Makes the final site in `dist/`                |
| `npm run preview` | Shows the final site from `dist/` on your computer |

## Put it online

Run `npm run build` and upload everything inside `dist/` to your web host. It works on a domain, a subdomain or in a subfolder.

On Vercel, Netlify or Cloudflare Pages, connect the repository and use:

- Build command: `npm run build`
- Output folder: `dist`

## Change the content

All text lists, dates and photos are in `src/data`. You rarely need to open a component.

| To change                                         | Edit                        |
| ------------------------------------------------- | --------------------------- |
| Registration form link, countdown date, hero facts | `src/data/event.js`         |
| Hero cards and highlights                         | `src/data/sessions.js`      |
| Speakers: photo, name, role, session              | `src/data/speakers.js`      |
| Moving poster row                                 | `src/data/posters.js`       |
| Agenda                                            | `src/data/agenda.js`        |
| Agenda PDF for download                           | `public/Vibha-27-Agenda.pdf` |
| Registration tabs, dates and benefits             | `src/data/registration.js`  |
| Partners and contact links                        | `src/data/partners.js`      |
| Menu links                                        | `src/data/navigation.js`    |
| Colours, fonts, page margins                      | `src/styles/tokens.css`     |

The session names and times in the registration tabs come from `src/data/agenda.js`. Each registration tab has its own button. It opens the tab's `url` in `src/data/registration.js` if set, otherwise `registrationUrl` in `src/data/event.js`. Until one of them has an `https://` link, the button opens an email to `registrationEmail`.

The dates and venue shown in the hero and overview text are in `src/sections/Hero/Hero.jsx` and `src/sections/Overview/Overview.jsx`.

## Folder structure

```
vibha-2027/
├── index.html               Page title, description, font link
├── public/                  Browser tab icon and the agenda PDF
└── src/
    ├── main.jsx             Starts the app
    ├── App.jsx              Puts the sections in order
    ├── data/                All content
    ├── sections/            One folder per page section, with its own CSS
    │   ├── Hero/            Logo, facts, card deck, countdown
    │   ├── Posters/         Endless poster row
    │   ├── Speakers/        Speakers on a turning drum
    │   ├── Overview/
    │   ├── Highlights/      Session list and swapping drawing
    │   ├── Registration/
    │   ├── Agenda/
    │   ├── Hackathon/
    │   └── Partners/        Partners and contact icons
    ├── components/          Header, Footer, Tabs, SessionDialog
    │   ├── Art/             Animated drawings in the poster style
    │   ├── PictureView/     A poster in front of the blurred page
    │   └── Decor/           Background shapes; positions are in layouts.js
    ├── animations/
    │   ├── cardArc.js       Laptop: cards in a curve, gather on scroll; countdown glides to centre
    │   ├── marquee.js       The endless poster row
    │   ├── cylinder.js      Speakers on a turning drum, the middle one highlighted
    │   ├── scrollDrift.js   Background shapes that move with the scroll
    │   ├── pinnedScroll.js  Holds the agenda screen still while its list moves
    │   └── cardStack.js     Phone and tablet: cards are thrown aside one by one
    ├── hooks/               Countdown, scroll and animation logic
    ├── styles/              Fonts, colours, base and shared styles
    └── assets/              Fonts, logos and photos
```

## Good to know

- The layout changes from laptop to phone and tablet at 1024px wide.
- Visitors who turn on "reduce motion" on their device get the site without animations.
- The animated drawings are code, in `src/components/Art`: `cardScenes.jsx` for the session cards, `scenes.jsx` for the rest. The data files pick them by name with `art`. The earlier photos are still in `src/assets/images` but are not used.
