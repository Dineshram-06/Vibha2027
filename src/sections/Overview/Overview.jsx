import Decor from '../../components/Decor/Decor.jsx';
import Art from '../../components/Art/Art.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import './Overview.css';

export default function Overview() {
  const ref = useReveal();

  return (
    <section id="overview" className="overview feature-panel has-decor" ref={ref} data-reveal="zoom">
      <div data-reveal="left" data-reveal-each>
        <h2>Conclave overview</h2>
        <p>
          VIBHA 2027 is a two-day startup conclave proposed by VCET for students, aspiring
          entrepreneurs and early-stage startups.
        </p>
        <p>
          On 28 January, 30 teams from 10 colleges compete in the hackathon finals, alongside two
          masterclasses. The main conclave on 29 January, at the Women’s College Auditorium, brings
          founders, industry experts and investors together for conversations, a startup expo and a
          product launch.
        </p>
        <div className="event-info">
          <div>
            <span>Venue</span>VCET campus &amp; Women’s College Auditorium
          </div>
          <div>
            <span>Proposed dates</span>
            <time dateTime="2027-01-28">28</time> &amp;{' '}
            <time dateTime="2027-01-29">29 January 2027</time>
          </div>
        </div>
      </div>
      <Art name="campus" className="overview-photo scroll-grow" data-reveal="right" />
      <Decor name="overview" inside />
    </section>
  );
}
