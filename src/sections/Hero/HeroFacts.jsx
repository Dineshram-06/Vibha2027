import { heroFacts } from '../../data/event.js';
import './HeroFacts.css';

/** Two columns of event facts, split by the orange line. Laptop only. */
export default function HeroFacts() {
  return (
    <div className="hero-facts">
      {heroFacts.map((column) => (
        <ul key={column[0].label}>
          {column.map(({ value, label }) => (
            <li key={label}>
              {value && (
                <>
                  <b>{value}</b>{' '}
                </>
              )}
              {label}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
