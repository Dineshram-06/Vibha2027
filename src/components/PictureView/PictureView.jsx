import { useCallback, useLayoutEffect, useRef } from 'react';
import { REDUCED_MOTION } from '../../hooks/useMediaQuery.js';
import './PictureView.css';

const EASE = 'cubic-bezier(0.18, 0.75, 0.2, 1)';

/**
 * One picture in front of the blurred page. It grows out of its place on the page
 * and goes back there when the visitor clicks anywhere else or presses Escape.
 * picture: { image, alt }. from: the <img> that was clicked.
 */
export default function PictureView({ picture, from, onClose }) {
  const dialogRef = useRef(null);
  const blurRef = useRef(null);
  const imageRef = useRef(null);
  const isClosing = useRef(false);

  const play = useCallback(
    (duration, direction) => {
      const start = from.getBoundingClientRect();
      const end = imageRef.current.getBoundingClientRect();
      const x = start.left + start.width / 2 - (end.left + end.width / 2);
      const y = start.top + start.height / 2 - (end.top + end.height / 2);
      const timing = {
        duration: window.matchMedia(REDUCED_MOTION).matches ? 0 : duration,
        easing: EASE,
        direction,
        fill: 'both',
      };
      blurRef.current.animate([{ opacity: 0 }, { opacity: 1 }], timing);
      return imageRef.current.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(${start.width / end.width})` },
          { transform: 'none' },
        ],
        timing,
      );
    },
    [from],
  );

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    play(480, 'normal');
    return () => dialog.close();
  }, [play]);

  const close = () => {
    if (isClosing.current) return;
    isClosing.current = true;
    play(320, 'reverse').onfinish = onClose;
  };

  return (
    <dialog
      ref={dialogRef}
      className="picture-view"
      aria-label={picture.alt}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target !== imageRef.current) close();
      }}
    >
      <div className="picture-blur" ref={blurRef} />
      <img ref={imageRef} src={picture.image} alt={picture.alt} />
      <button type="button" className="picture-close">
        Close
      </button>
    </dialog>
  );
}
