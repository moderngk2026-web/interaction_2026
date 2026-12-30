import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Asterisk } from "lucide-react";

export default function RegisterPage() {
  return <main className="inner-page">
    <section className="page-hero page-hero--register"><div className="page-container"><div className="page-hero__meta"><span>INTERACTION 2027 / REGISTRATION</span><Asterisk size={30} strokeWidth={1.4} /></div><h1>Good things<br /><em>take shape.</em></h1><div className="page-hero__bottom"><p>We are getting the next edition ready. Registration is not open yet.</p><span>COMING SOON <ArrowUpRight size={18} /></span></div></div></section>
    <section className="registration-section"><div className="page-container registration-grid"><div><span className="eyebrow">REGISTRATION STATUS</span><h2>Opening<br /><em>after confirmation.</em></h2><p>The Interaction 2027 events, dates, fees, payment details, and registration rules are being finalized. We will open registration only after they are confirmed.</p><Link href="/" className="text-link text-link--dark"><ArrowLeft size={18} /> Back to home</Link></div><div className="registration-status-card"><div className="registration-status-card__top"><span className="status-dot" /> NOT OPEN YET</div><div className="registration-status-card__symbol">27<span>✳</span></div><p>Check this page for the official registration announcement.</p><Link href="/events">Explore event themes <ArrowUpRight size={18} /></Link></div></div></section>
  </main>;
}
