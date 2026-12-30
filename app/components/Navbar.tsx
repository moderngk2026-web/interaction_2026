"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header__inner page-container">
        <Link href="/" className="site-brand" onClick={() => setOpen(false)} aria-label="Interaction 2027 home">
          <span className="site-brand__mark" aria-hidden="true">i<span>.</span></span>
          <span className="site-brand__text">INTERACTION <strong>2027</strong><small>MODERN COLLEGE · GANESHKHIND, PUNE</small></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className={pathname === link.href ? "active" : ""}>{link.label}</Link>)}
        </nav>
        <Link href="/register" className="header-cta">Registration updates <ArrowUpRight size={16} /></Link>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={18} /></Link>)}
        <Link href="/register" onClick={() => setOpen(false)}>Registration updates<ArrowUpRight size={18} /></Link>
      </nav>}
    </header>
  );
}
