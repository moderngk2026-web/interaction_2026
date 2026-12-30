import Link from "next/link";
import { ArrowUpRight, Asterisk, Users } from "lucide-react";

export default function TeamPage() {
  return <main className="inner-page festival-site"><section className="page-hero"><div className="page-container"><div className="page-hero__meta"><span>INTERACTION 2027 / OUR TEAM</span><Asterisk size={30} /></div><h1>Meet the<br /><em>people behind it.</em></h1><div className="page-hero__bottom"><p>The Interaction 2027 organizing team is being confirmed.</p><span>COMING SOON ✳</span></div></div></section><section className="contact-section"><div className="page-container contact-grid"><div><span className="section-label">THE 2027 CREW</span><h2>Made by<br /><em>people like you.</em></h2><p>We will introduce the confirmed student and faculty coordinators here. Previous edition team details are not being presented as the 2027 team.</p><Link href="/contact" className="button button--dark">Contact updates <ArrowUpRight size={18} /></Link></div><div className="contact-card"><span>01 / TEAM STATUS</span><Users size={48} /><h3>Names coming<br />soon.</h3><p>Check back for the official team announcement.</p></div></div></section></main>;
}
