"use client";

import { useState } from "react";
import { ArrowUpRight, Clapperboard, Code2, Lightbulb, Mic2 } from "lucide-react";

const themes = [
  { id: "tech", number: "01", title: "Tech & ideas", icon: Code2, color: "blue", description: "For the builders, experimenters, and people asking what comes next.", examples: ["Data visualization", "AI exploration", "Prompting", "Poster making"] },
  { id: "words", number: "02", title: "Words & debate", icon: Mic2, color: "pink", description: "For people with a story to tell or a point of view worth sharing.", examples: ["Public speaking", "Debate", "Storytelling", "Poetry"] },
  { id: "creative", number: "03", title: "Art & performance", icon: Clapperboard, color: "yellow", description: "For creators who bring a room to life and see things differently.", examples: ["Acting", "Street play", "Short film"] },
  { id: "strategy", number: "04", title: "Strategy & play", icon: Lightbulb, color: "green", description: "For teams who like a challenge and love thinking on their feet.", examples: ["Treasure hunt", "Gaming", "Case challenge", "Mock market"] },
];

export default function EventExplorer() {
  const [active, setActive] = useState(themes[0].id);
  const theme = themes.find((item) => item.id === active) ?? themes[0];

  return <div className="event-explorer">
    <div className="event-tabs" role="tablist" aria-label="Event themes">{themes.map((item) => <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-selected={active === item.id} aria-controls="event-theme-panel" onClick={() => setActive(item.id)} className={`event-tab event-tab--${item.color} ${active === item.id ? "is-active" : ""}`}><item.icon size={24} /><span>{item.title}</span><span className="event-tab__number">{item.number}</span></button>)}</div>
    <div id="event-theme-panel" role="tabpanel" aria-labelledby={`tab-${theme.id}`} className={`event-panel event-panel--${theme.color}`}>
      <div className="event-panel__header"><span>EXPLORE / {theme.number}</span><ArrowUpRight size={28} /></div>
      <div className="event-panel__body"><div><theme.icon size={54} strokeWidth={1.5} /><h2>{theme.title}</h2><p>{theme.description}</p></div><div className="event-panel__list"><span>PREVIOUS PROGRAMME EXAMPLES</span>{theme.examples.map((example, index) => <div key={example}><span>{String(index + 1).padStart(2, "0")}</span>{example}</div>)}</div></div>
    </div>
  </div>;
}
