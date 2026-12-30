import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, CalendarDays, Sparkles, Ticket, Users } from "lucide-react";
import FestivalExplorer from "./components/FestivalExplorer";

export default function Home() {
  return <main className="festival-site">
    <section className="festival-hero">
      <div className="page-container festival-hero__inner">
        <div className="festival-hero__copy">
          <div className="hero-pin"><span className="status-dot" /> THE NEXT EDITION IS ON ITS WAY</div>
          <p className="hero-eyebrow">Modern College, Ganeshkhind, Pune presents</p>
          <h1>INTERACTION <span>2027<span className="headline-star">✳</span></span></h1>
          <p className="hero-lead">A festival of bright ideas, big energy, and people who love to make things happen.</p>
          <div className="hero-buttons"><Link href="/events" className="button button--dark">Explore the vibe <ArrowUpRight size={18} /></Link><Link href="/register" className="button button--paper">Registration updates <ArrowRight size={18} /></Link></div>
          <div className="hero-footnote"><span>✳</span> 2027 dates and programme to be announced</div>
        </div>
        <div className="festival-hero__art" aria-hidden="true">
          <div className="poster-shadow" />
          <div className="poster-card">
            <div className="poster-card__top"><span>THE CAMPUS<br />IS CALLING!</span><Sparkles size={34} /></div>
            <div className="poster-card__burst">LET&apos;S<br />GO!</div>
            <div className="poster-card__smile">☺</div>
            <div className="poster-card__bottom">THINK <span>✳</span> CREATE <span>✳</span> CONNECT</div>
          </div>
          <div className="poster-sticker poster-sticker--blue">GOOD<br />IDEAS<br />AHEAD ↗</div>
          <div className="poster-sticker poster-sticker--pink">YOU<br />BELONG<br />HERE!</div>
          <div className="poster-squiggle">〰</div>
        </div>
      </div>
      <div className="festival-ribbon"><div>THINK BIG ✳ MAKE NOISE ✳ FIND YOUR PEOPLE ✳ INTERACTION 2027 ✳ THINK BIG ✳ MAKE NOISE ✳ FIND YOUR PEOPLE ✳ INTERACTION 2027 ✳</div></div>
    </section>

    <section className="festival-about" id="about"><div className="page-container festival-about__grid"><div className="about-doodle"><div className="about-doodle__circle">I<span>✳</span></div><div className="about-doodle__label">MADE FOR<br />CURIOUS MINDS</div><div className="about-doodle__ticket">ADMIT<br />IDEAS<br /><small>2027</small></div></div><div className="about-copy"><span className="section-label">01 / WHAT&apos;S THE BUZZ?</span><h2>Not your usual<br /><em>college event.</em></h2><p>Interaction brings students together through technology, creativity, and collaboration. It is a place to try something new, meet your people, and share what you can do.</p><div className="about-points"><span><Asterisk size={20} /> Fresh ideas</span><span><Users size={20} /> New connections</span><span><Sparkles size={20} /> Good energy</span></div></div></div></section>

    <section className="pick-section"><div className="page-container"><div className="section-heading"><div><span className="section-label">02 / MAKE IT YOURS</span><h2>What are you <em>into?</em></h2></div><p>Tap the stickers and make a little Interaction pass. There is room for every kind of curious mind here.</p></div><FestivalExplorer /></div></section>

    <section className="festival-info"><div className="page-container festival-info__grid"><div className="info-card info-card--yellow"><div className="info-card__top"><span>THE PROGRAMME</span><Ticket size={30} /></div><h3>Something for<br /><em>everyone.</em></h3><p>Expect a mix of technology, expression, creativity, and team challenges. The 2027 lineup is still being finalized.</p><Link href="/events">See the themes <ArrowUpRight size={18} /></Link></div><div className="info-card info-card--blue"><div className="info-card__top"><span>MARK YOUR CALENDAR</span><CalendarDays size={30} /></div><h3>Dates are<br /><em>coming soon.</em></h3><p>We will share the official schedule, rules, and registration details once confirmed.</p><Link href="/register">Check status <ArrowUpRight size={18} /></Link></div></div></section>

    <section className="festival-closer"><div className="page-container"><div className="closer-sticker">SEE YOU<br />THERE!<span>✳</span></div><span className="section-label">THE NEXT CHAPTER</span><h2>Let&apos;s make<br /><em>some memories.</em></h2><p>Interaction 2027 is taking shape. Come back soon for the official announcement.</p><Link href="/contact" className="button button--dark">Stay connected <ArrowDownRight size={19} /></Link></div></section>
  </main>;
}
