import { useRef } from 'react';
import { useLiquidPill } from '../../hooks/useLiquidPill.js';
import './Tabs.css';

/**
 * The row of tab buttons, with arrow-key support. Each tab needs a panel with
 * role="tabpanel" and the id `${tab.id}-panel`; Tabs below adds them.
 */
export function TabList({ label, tabs, activeId, onChange }) {
  const buttons = useRef([]);
  const activeIndex = tabs.findIndex((tab) => tab.id === activeId);
  const listRef = useLiquidPill(buttons, activeIndex);

  const onKeyDown = (event, index) => {
    const target = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onChange(tabs[target].id);
    buttons.current[target].focus();
  };

  return (
    <>
      <div role="tablist" className="tab-list" aria-label={label} ref={listRef}>
        {/* The dark pill. The filter melts its three parts into one liquid shape. */}
        <span className="tab-liquid" aria-hidden="true">
          <i className="liquid-front" />
          <i className="liquid-neck" />
          <i className="liquid-back" />
        </span>
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${tab.id}-tab`}
              aria-selected={isActive}
              aria-controls={`${tab.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <svg className="tab-goo" width="0" height="0" aria-hidden="true">
        <filter id="tab-goo" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
        </filter>
      </svg>
    </>
  );
}

/**
 * Tab buttons with their panels underneath.
 * tabs: [{ id, label, content }]
 */
export default function Tabs({ label, tabs, activeId, onChange, panelsClassName }) {
  return (
    <>
      <TabList label={label} tabs={tabs} activeId={activeId} onChange={onChange} />
      <div className={panelsClassName}>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`${tab.id}-panel`}
            className="tab-panel"
            aria-labelledby={`${tab.id}-tab`}
            tabIndex={0}
            hidden={tab.id !== activeId}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </>
  );
}
