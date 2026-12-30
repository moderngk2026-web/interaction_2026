import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import EventExplorer from "../components/EventExplorer";

export default function EventsPage() {
  return <main className="inner-page festival-site">
    <section className="page-hero page-hero--events"><div className="page-container"><div className="page-hero__meta"><span>INTERACTION 2027 / EVENTS</span><Asterisk size={30} /></div><div className="page-hero__sticker">PICK YOUR<br />THING!<span>✳</span></div><h1>So much to<br /><em>get into.</em></h1><div className="page-hero__bottom"><p>Tech, creativity, words, teamwork. There is more than one way to take part.</p><span>SCROLL & EXPLORE ↓</span></div></div></section>
    <section className="event-themes"><div className="page-container"><div className="programme-notice"><span className="status-dot" /><p>The Interaction 2027 lineup, rules, fees, and dates are awaiting confirmation. The themes below show examples from the previous programme.</p></div><div className="section-heading"><div><span className="section-label">01 / FIND YOUR SPACE</span><h2>Take a <em>look around.</em></h2></div><p>Click a theme to explore the kinds of activities Interaction has featured.</p></div><EventExplorer /></div></section>
    <section className="event-bottom"><div className="page-container"><span className="section-label">WHAT&apos;S NEXT?</span><h2>See something<br /><em>you like?</em></h2><p>Registration will open when the 2027 programme and payment details are confirmed.</p><Link className="button button--dark" href="/register">Check registration status <ArrowUpRight size={18} /></Link></div></section>
  </main>;
}
