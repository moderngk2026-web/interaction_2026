import Link from "next/link";
import { ArrowUpRight, Asterisk, MapPin } from "lucide-react";

export default function ContactPage() {
  return <main className="inner-page">
    <section className="page-hero page-hero--contact"><div className="page-container"><div className="page-hero__meta"><span>INTERACTION 2027 / CONTACT</span><Asterisk size={30} strokeWidth={1.4} /></div><h1>Let&apos;s start a<br /><em>conversation.</em></h1><div className="page-hero__bottom"><p>The official 2027 contact details will be shared here soon.</p><span>UPDATES SOON <ArrowUpRight size={18} /></span></div></div></section>
    <section className="contact-section"><div className="page-container contact-grid"><div><span className="eyebrow">THE 2027 TEAM</span><h2>Connection<br /><em>starts here.</em></h2><p>The 2027 coordinator names, direct contacts, and venue details are being confirmed. We will publish them here when available.</p><Link href="/register" className="text-link text-link--dark">See registration status <ArrowUpRight size={18} /></Link></div><div className="contact-card"><span>01 / LOCATION</span><MapPin size={36} strokeWidth={1.2} /><h3>Modern College<br />Ganeshkhind, Pune, India</h3><p>The specific event venue will be announced with the 2027 schedule.</p></div></div></section>
    <section className="contact-strip"><div className="page-container"><span className="status-dot" /> Official 2027 contact information is coming soon.</div></section>
  </main>;
}
