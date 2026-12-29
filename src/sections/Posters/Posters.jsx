import { useState } from 'react';
import PictureView from '../../components/PictureView/PictureView.jsx';
import { posters } from '../../data/posters.js';
import { useMarquee } from '../../hooks/useMarquee.js';
import { PHONE, useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Posters.css';

const SPEED = 55; // px per second, from left to right
const PHONE_DWELL = 1000; // ms each poster rests on a phone, so it can be read

/** The event posters in an endless row. A click brings one to the front. */
export default function Posters() {
  const isPhone = useMediaQuery(PHONE);
  const rowRef = useMarquee({ speed: SPEED, dwell: isPhone ? PHONE_DWELL : 0 });
  const ref = useReveal();
  const [opened, setOpened] = useState(null); // { picture, from }

  // Enter opens the poster in the middle of the row.
  const onKeyDown = (event) => {
    if (event.key !== 'Enter' || event.target !== event.currentTarget) return;
    event.preventDefault(); // or the same key press would also press Close
    const middle = window.innerWidth / 2;
    const distance = (item) => {
      const { left, width } = item.getBoundingClientRect();
      return Math.abs(left + width / 2 - middle);
    };
    const items = [...event.currentTarget.querySelectorAll('.poster')];
    items.reduce((best, item) => (distance(item) < distance(best) ? item : best)).click();
  };

  return (
    <section id="posters" className="posters" aria-label="Event posters" ref={ref}>
      <div
        className="poster-row"
        ref={rowRef}
        data-reveal="up"
        role="group"
        aria-label="Posters. Use the left and right arrow keys to move and Enter to open."
        tabIndex={0}
        data-paused={opened ? '' : undefined}
        onKeyDown={onKeyDown}
      >
        <div className="poster-track">
          {/* Four copies make the loop seamless on any screen */}
          {[0, 1, 2, 3].map((copy) => (
            <div className="poster-set" key={copy} aria-hidden={copy > 0}>
              {posters.map((poster) => (
                <button
                  type="button"
                  className="poster"
                  key={poster.image}
                  tabIndex={-1}
                  onClick={(event) =>
                    setOpened({ picture: poster, from: event.currentTarget.firstElementChild })
                  }
                >
                  <img
                    src={poster.image}
                    alt={copy ? '' : poster.alt}
                    width="900"
                    height="1200"
                    draggable="false"
                  />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {opened && <PictureView {...opened} onClose={() => setOpened(null)} />}
    </section>
  );
}
