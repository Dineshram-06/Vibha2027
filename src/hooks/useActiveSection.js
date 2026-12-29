import { useEffect, useState } from 'react';

const READING_LINE = 145; // px from the top of the screen, just under the header

/** Id of the section under the header, used to highlight its menu link. */
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const current = ids.find((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= READING_LINE && box.bottom > READING_LINE;
      });
      setActiveId(current ?? null);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [ids]);

  return activeId;
}
