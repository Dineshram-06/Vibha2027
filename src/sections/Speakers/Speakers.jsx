import Decor from '../../components/Decor/Decor.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import SpeakerCylinder from './SpeakerCylinder.jsx';
import './Speakers.css';

export default function Speakers() {
  const ref = useReveal();

  return (
    <section id="speakers" className="speakers section split has-decor" ref={ref}>
      <div className="speakers-intro" data-reveal="left" data-reveal-each>
        <h2 className="section-title">
          Speakers <span aria-hidden="true">&amp;</span>
          <span className="visually-hidden">and</span> mentors
        </h2>
        <p>
          Founders, industry experts, mentors and investors from across Tamil Nadu. Names and photos
          will appear here as they are confirmed.
        </p>
      </div>
      <SpeakerCylinder />
      <Decor name="speakers" />
    </section>
  );
}
