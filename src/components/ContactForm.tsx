"use client";
import { useState } from 'react';
import { profile } from '@/data/site';
export default function ContactForm() {
  const [status, setStatus] = useState('');
  return <form className="contact-form" onSubmit={e => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Model booking enquiry from ${form.get('name')}`);
    const body = encodeURIComponent(`${form.get('message')}\n\nFrom: ${form.get('name')} (${form.get('email')})`);
    setStatus('Your email application will open. Please send the prepared message there.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }}>
    <input name="name" required placeholder="Your name" aria-label="Your name" />
    <input name="email" required type="email" placeholder="Your email" aria-label="Your email" />
    <textarea name="message" required rows={3} placeholder="Tell me about your project" aria-label="Your message" />
    <button type="submit">SEND ENQUIRY</button>
    <p aria-live="polite" className="form-status">{status}</p>
  </form>;
}
