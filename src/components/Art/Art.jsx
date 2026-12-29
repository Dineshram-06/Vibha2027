import { useEffect, useRef } from 'react';
import { scenes } from './scenes.jsx';
import './Art.css';

const rays = Array.from({ length: 18 }, (_, i) => {
  const at = (degrees) => {
    const angle = (degrees * Math.PI) / 180;
    return `${(200 + 400 * Math.cos(angle)).toFixed(1)} ${(300 + 400 * Math.sin(angle)).toFixed(1)}`;
  };
  return `M200 300L${at(i * 20)}A400 400 0 0 1 ${at(i * 20 + 10)}Z`;
}).join('');

// One observer for all drawings: only those on screen move.
const onScreen = new IntersectionObserver((entries) =>
  entries.forEach(({ target, isIntersecting }) =>
    target.toggleAttribute('data-playing', isIntersecting),
  ),
);

/**
 * An animated drawing that fills its box. `name` is one of scenes.jsx.
 * `wide` is for low, wide boxes: it shows a session card's whole object instead of cropping it.
 */
export default function Art({ name, wide = false, className = '', ...rest }) {
  const ref = useRef(null);
  const { Scene, sky, rays: rayColor, floor } = scenes[name];

  useEffect(() => {
    const element = ref.current;
    onScreen.observe(element);
    return () => onScreen.unobserve(element);
  }, []);

  return (
    <svg
      ref={ref}
      className={`art ${className}`}
      viewBox={wide ? '0 62 400 276' : '0 0 400 400'}
      preserveAspectRatio={wide ? 'xMidYMid meet' : 'xMidYMid slice'}
      aria-hidden="true"
      {...rest}
    >
      <rect x="-400" y="-200" width="1200" height="800" fill={sky} />
      <path className="art-sun" d={rays} fill={rayColor} />
      {floor && <rect x="-400" y="300" width="1200" height="300" fill={floor} />}
      <Scene />
    </svg>
  );
}
