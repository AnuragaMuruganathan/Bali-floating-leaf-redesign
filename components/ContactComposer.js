'use client';

import { useState } from 'react';

export default function ContactComposer() {
  const [note, setNote] = useState('');

  const compose = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name');
    const subject = `Retreat consultation — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${data.get('email')}`,
      `Retreat type: ${data.get('retreatType')}`,
      `Group size: ${data.get('groupSize') || 'Not specified'}`,
      '',
      data.get('message'),
    ].join('\n');
    setNote('Your email app should open with this enquiry. Review it there, then send when ready.');
    window.location.href = `mailto:concierge@bali-floatingleaf.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form" onSubmit={compose}>
      <div className="form-row">
        <label>Full name<input type="text" name="name" autoComplete="name" required /></label>
        <label>Email address<input type="email" name="email" autoComplete="email" spellCheck={false} required /></label>
      </div>
      <div className="form-row">
        <label>Retreat type<select name="retreatType" defaultValue="Group retreat"><option>Group retreat</option><option>Personal retreat</option><option>Corporate retreat</option></select></label>
        <label>Group size<input type="number" name="groupSize" min="1" max="100" inputMode="numeric" placeholder="Optional" /></label>
      </div>
      <label>Tell us what you are planning<textarea name="message" rows="3" required placeholder="Preferred dates, group needs, and the experience you want to create…" /></label>
      <button className="button button-primary" type="submit">Compose consultation email</button>
      <p className="form-note" aria-live="polite">{note || 'This opens your email app. Nothing is sent without your review.'}</p>
    </form>
  );
}
