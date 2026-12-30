"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Clapperboard, Code2, Lightbulb, Mic2 } from "lucide-react";

const interests = [
  { id: "tech", label: "Tech & ideas", icon: Code2, color: "blue" },
  { id: "words", label: "Words & debate", icon: Mic2, color: "pink" },
  { id: "creative", label: "Art & performance", icon: Clapperboard, color: "yellow" },
  { id: "strategy", label: "Strategy & play", icon: Lightbulb, color: "green" },
];

export default function FestivalExplorer() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  const chosen = interests.filter((item) => selected.includes(item.id));

  return <div className="festival-explorer">
    <div className="interest-grid" aria-label="Choose the Interaction themes that interest you">
      {interests.map((interest) => <button type="button" key={interest.id} onClick={() => toggle(interest.id)} aria-pressed={selected.includes(interest.id)} className={`interest-sticker interest-sticker--${interest.color} ${selected.includes(interest.id) ? "is-picked" : ""}`}>
        <span className="interest-sticker__icon"><interest.icon size={29} strokeWidth={2.2} /></span>
        <span>{interest.label}</span>
        <span className="interest-sticker__check">{selected.includes(interest.id) ? <Check size={19} strokeWidth={3} /> : "+"}</span>
      </button>)}
    </div>
    <div className="festival-pass" aria-live="polite">
      <div className="festival-pass__top"><span>YOUR INTERACTION PASS</span><span>2027 ✳</span></div>
      <div className="festival-pass__body">
        <div><strong>{selected.length === 0 ? "Pick your interests!" : `${selected.length} ${selected.length === 1 ? "interest" : "interests"} on your pass`}</strong><p>{selected.length === 0 ? "Tap the stickers to make your own festival pass." : "Nice picks. Your kind of Interaction is taking shape."}</p></div>
        <div className="festival-pass__stamps">{chosen.length === 0 ? <span className="festival-pass__empty">✳</span> : chosen.map((item) => <span key={item.id} className={`festival-pass__stamp festival-pass__stamp--${item.color}`}>{item.label}</span>)}</div>
      </div>
      <Link href="/events">Explore event themes <ArrowUpRight size={17} /></Link>
    </div>
  </div>;
}
