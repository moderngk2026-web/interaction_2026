import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-top">
          <div><span className="eyebrow eyebrow--light">A new chapter is coming</span><h2>Let&apos;s make<br /><em>something happen.</em></h2></div>
          <Link href="/contact" className="footer-circle" aria-label="Contact the Interaction 2027 team"><ArrowUpRight size={30} /></Link>
        </div>
        <div className="footer-bottom">
          <div className="footer-identity"><span className="footer-identity__mark">i.</span><span>INTERACTION 2027<small>Modern College, Ganeshkhind, Pune</small></span></div>
          <div className="footer-links"><Link href="/">Home</Link><Link href="/events">Events</Link><Link href="/register">Registration</Link><Link href="/contact">Contact</Link></div>
          <Link className="footer-email" href="/contact">2027 contact details <ArrowUpRight size={16} /></Link>
        </div>
        <div className="footer-legal"><span>© 2027 Interaction. Department of Computer Science.</span><span>Built for curious minds.</span></div>
      </div>
    </footer>
  );
}
