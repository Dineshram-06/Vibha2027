import Decor from '../../components/Decor/Decor.jsx';
import Art from '../../components/Art/Art.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import './Hackathon.css';

export default function Hackathon() {
  const ref = useReveal();

  return (
    <section id="hackathon" className="hackathon feature-panel has-decor" ref={ref} data-reveal="zoom">
      <Art name="teamTable" className="scroll-grow" data-reveal="left" />
      <div data-reveal="right" data-reveal-each>
        <h2 className="section-title">Hackathon finals</h2>
        <p>
          30 teams from 10 colleges compete in the finals on 28 January 2027. Each team demonstrates
          its prototype and how it could solve a real problem.
        </p>
        <details>
          <summary>How to take part</summary>
          <p>
            The challenge brief, team size, submission deadline and entry link will be posted here
            when confirmed.
          </p>
        </details>
      </div>
      <Decor name="hackathon" inside />
    </section>
  );
}
