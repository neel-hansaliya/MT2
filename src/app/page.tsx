"use client";
import Image from 'next/image';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Instagram, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import Marquee from '@/components/Marquee';
import ContactForm from '@/components/ContactForm';
import { profile, images } from '@/data/site';
const nav = [['ABOUT ME', '#about'], ['PORTFOLIO', '#portfolio'], ['HEADSHOTS', '#headshots'], ['CONTACT', '#contact']];
function Photo({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return <div className={`photo-frame ${className}`}><Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 40vw" className="object-cover" /></div>;
}
export default function Home() {
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const statsPhotos = [images.stats, images.heroSide, images.about];
  const move = (delta: number) => setSlide(v => (v + delta + statsPhotos.length) % statsPhotos.length);
  return <main id="top">
    <section id="home" className="hero">
      <aside className="hero-sidebar" aria-label="Section navigation">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</aside>
      <div className="hero-copy"><div className="hero-border" /><div className="hero-copy-inner"><p className="eyebrow">{profile.role}</p><h1 className="serif hero-title">{profile.firstName}<br />{profile.lastName}</h1><a className="hero-cta" href="#portfolio"><span>View My<br />Portfolio</span><ArrowRight size={36} strokeWidth={1.5} /></a></div></div>
      <div className="hero-images"><Photo priority src={images.heroMain} alt="Main fashion model portrait" className="hero-main-photo" /><Photo priority src={images.heroSide} alt="Secondary fashion model portrait" className="hero-side-photo" /></div>
      <button className="mobile-menu-button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
      {menu && <nav className="mobile-menu">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}</nav>}
    </section>
    <section id="headshots" className="headshots-section"><div className="gallery-heading"><ArrowLeft className="heading-arrow" size={48} strokeWidth={1.3} /><div><h2 className="serif">HI, I'M {profile.firstName} GOES HERE</h2><p>{profile.tagline}</p></div><ArrowRight className="heading-arrow" size={48} strokeWidth={1.3} /></div><Marquee photos={images.headshots} duration={75} variant="headshots" /></section>
    <section id="about" className="about-section"><Image src={images.about} alt="Model editorial lifestyle background" fill sizes="100vw" className="object-cover" /><motion.div className="about-card" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7 }}><h2 className="serif">I'M {profile.firstName}, FASHION AND FILM MODEL</h2><p>{profile.bio}</p><a href="#stats">Read About My Story →</a></motion.div></section>
    <section id="stats" className="stats-section"><div className="stats-image"><Image src={statsPhotos[slide]} alt="Model portrait slideshow" fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" /><div className="stats-arrows"><button onClick={() => move(-1)} aria-label="Previous photo"><ArrowLeft size={34} strokeWidth={1.5} /></button><button onClick={() => move(1)} aria-label="Next photo"><ArrowRight size={34} strokeWidth={1.5} /></button></div></div><div className="stats-copy"><h2 className="serif">HI, I'M {profile.firstName} GOES HERE</h2><div className="stats-grid">{profile.stats.map(s => <div key={s.label}><p>{s.label}</p><span>{s.value}</span></div>)}</div></div></section>
    <section id="portfolio" className="portfolio-section"><div className="portfolio-heading"><div><p className="small-heading">VIEW MY PAST WORK <span>────────</span></p><h2 className="serif">LIFESTYLE</h2></div><a href="#contact" className="portfolio-cta">GO TO PORTFOLIO</a><div className="portfolio-arrows" aria-hidden="true"><ArrowLeft size={42} strokeWidth={1.3} /><ArrowRight size={42} strokeWidth={1.3} /></div></div><Marquee photos={images.lifestyle} duration={90} variant="lifestyle" /></section>
    <section className="instagram-section"><div className="instagram-heading"><p>FOLLOW | @INSTAGRAMHANDLE</p><a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={30} /></a></div><div className="instagram-grid">{images.headshots.slice(0, 5).map((src, i) => <Photo key={src} src={src} alt={`Instagram gallery photo ${i + 1}`} className="instagram-photo" />)}</div></section>
    <section id="contact" className="contact-section"><div className="agency-block"><h2 className="serif">AGENCY</h2><div className="heading-rule" /><p>AVAILABLE FOR REPRESENTATION</p><a href={`mailto:${profile.email}`}>{profile.email}</a><p className="agency-description">Fashion, commercial, editorial and creative bookings.</p></div><div className="contact-block"><h2 className="serif">CONTACT</h2><div className="heading-rule" /><p>{profile.name}</p><a href={`mailto:${profile.email}`}>{profile.email}</a><p>{profile.location}</p><ContactForm /></div></section>
    <footer className="footer"><div className="footer-links"><h3 className="serif">LINKS</h3><div>{[['Home', '#home'], ['Headshots', '#headshots'], ['About Me', '#about'], ['Portfolio', '#portfolio'], ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div></div><div className="footer-name serif">{profile.firstName}<br />{profile.lastName}</div><div className="footer-social"><a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={32} /></a></div><Photo src={images.footer} alt="Fashion portrait in footer" className="footer-photo" /></footer>
    <div className="copyright">Copyright © {new Date().getFullYear()} {profile.name}. All Rights Reserved.</div>
  </main>;
}
