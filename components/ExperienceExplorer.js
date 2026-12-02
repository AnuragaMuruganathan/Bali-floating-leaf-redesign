'use client';

import { useState } from 'react';
import ResponsiveImage from './ResponsiveImage';

const experiences = [
  { title: 'Community', text: 'Private spaces for genuine connection and shared presence.', image: 'communityYoga', alt: 'A group practising yoga together in the open-air shala' },
  { title: 'Cultural immersion', text: 'Authentic Balinese ceremonies, people, and sacred places.', image: 'melukat', alt: 'Guests visiting a Balinese temple as part of a cultural experience' },
  { title: 'Nourishing food', text: 'Farm-to-table menus adapted to your group’s needs.', image: 'dining', alt: 'Fresh farm-to-table food served at Floating Leaf' },
  { title: 'Healing and renewal', text: 'Sound healing, rest, and time to reconnect.', image: 'sound', alt: 'A sound healing session with traditional instruments' },
];

export default function ExperienceExplorer() {
  const [active, setActive] = useState(0);
  return (
    <div className="experience-grid">
      <div className="experience-list" data-reveal>
        {experiences.map((item, index) => (
          <button
            type="button"
            key={item.title}
            className={active === index ? 'active' : ''}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </button>
        ))}
      </div>
      <div className="experience-visual" data-reveal>
        {experiences.map((item, index) => (
          <div className={`experience-frame${active === index ? ' active' : ''}`} key={item.image} aria-hidden={active !== index}>
            <ResponsiveImage name={item.image} alt={active === index ? item.alt : ''} crop="square" sizes="(max-width: 1023px) 100vw, 52vw" />
          </div>
        ))}
        <div className="experience-caption"><strong>{experiences[active].title}</strong><span>Made part of your retreat, not added as an afterthought.</span></div>
      </div>
    </div>
  );
}
