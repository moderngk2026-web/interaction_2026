"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Asterisk } from "lucide-react";
import { registrationConfig } from "@/lib/registration-config";

type Details = { name: string; email: string; mobile: string; collegeName: string };
const emptyDetails = (): Details => ({ name: "", email: "", mobile: "", collegeName: "" });
const participantFields: { key: keyof Details; label: string; type: string }[] = [
  { key: "name", label: "Full name", type: "text" },
  { key: "email", label: "Email", type: "email" },
  { key: "mobile", label: "Mobile number", type: "tel" },
  { key: "collegeName", label: "College name (optional)", type: "text" },
];

export default function RegisterPage() {
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [teamSizes, setTeamSizes] = useState<Record<number, number>>({});
  const [teamMembers, setTeamMembers] = useState<Record<number, Details[]>>({});

  const selectedEvents = registrationConfig.events.filter((event) => selectedIds.includes(event.id));
  const total = selectedEvents.reduce((sum, event) => sum + event.pricePerPerson * (event.mode === "team" ? teamSizes[event.id] || event.minTeamSize || 2 : 1), 0);

  function toggleEvent(id: number) {
    const event = registrationConfig.events.find((item) => item.id === id);
    if (!event) return;
    setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    if (event.mode === "team" && !teamSizes[id]) {
      setTeamSizes((current) => ({ ...current, [id]: event.minTeamSize || 2 }));
      setTeamMembers((current) => ({ ...current, [id]: Array.from({ length: (event.minTeamSize || 2) - 1 }, emptyDetails) }));
    }
  }

  function resizeTeam(id: number, size: number) {
    setTeamSizes((current) => ({ ...current, [id]: size }));
    setTeamMembers((current) => ({ ...current, [id]: Array.from({ length: size - 1 }, (_, index) => current[id]?.[index] || emptyDetails()) }));
  }

  function updateTeamMember(id: number, index: number, key: keyof Details, value: string) {
    setTeamMembers((current) => ({ ...current, [id]: current[id].map((member, memberIndex) => memberIndex === index ? { ...member, [key]: value } : member) }));
  }

  return <main className="inner-page festival-site">
    <section className="page-hero page-hero--register"><div className="page-container">
      <div className="page-hero__meta"><span>INTERACTION 2027 / REGISTRATION</span><Asterisk size={30} strokeWidth={1.4} /></div>
      <h1>Find your<br /><em>place here.</em></h1>
      <div className="page-hero__bottom"><p>22–23 January 2027. Five events, plenty of ways to take part.</p><span>EXPLORE THE FORM <ArrowUpRight size={18} /></span></div>
    </div></section>

    <section className="registration-section"><div className="page-container">
      <div className="reg-heading"><div><span className="section-label">01 / CHOOSE YOUR EVENTS</span><h2>Make it <em>your event.</em></h2></div><p>Each event costs ₹100 per person. Gamer Strike and Mind Marathon are group events for 2–4 people, including you.</p></div>
      <div className="reg-notice" role="status"><span className="status-dot" /><p>The payment images below are placeholders. You can explore the form now. Receipt upload and submission will open after real QR images cover every total from ₹100 to ₹1,100 and registration setup is complete.</p></div>
      <div className="reg-layout">
        <div className="reg-main">
          <section className="reg-card reg-card--events"><h3>Pick your events</h3><p className="reg-card__intro">Choose one or more. Group fees update with the number of team members.</p>
            <div className="reg-event-list">{registrationConfig.events.map((event) => {
              const selected = selectedIds.includes(event.id);
              const size = teamSizes[event.id] || event.minTeamSize || 2;
              return <div className={`reg-event ${selected ? "reg-event--selected" : ""}`} key={event.id}>
                <label className="reg-event__choice"><input type="checkbox" checked={selected} onChange={() => toggleEvent(event.id)} /><span className="reg-event__number">{event.code}</span><span className="reg-event__name"><strong>{event.name}</strong><small>{event.mode === "team" ? "GROUP, 2–4 PEOPLE" : "INDIVIDUAL"}</small></span><span className="reg-event__price">₹100<span>/ person</span></span></label>
                {selected && event.mode === "team" && <div className="reg-team">
                  <label>Team size, including you <select value={size} onChange={(change) => resizeTeam(event.id, Number(change.target.value))}>{[2, 3, 4].map((count) => <option key={count} value={count}>{count} people</option>)}</select></label>
                  <p>Your details below count as player 1. Enter each other player’s name, email, and mobile number; college name is optional.</p>
                  <div className="reg-team__members">{(teamMembers[event.id] || []).map((member, index) => <fieldset key={index}><legend>Player {index + 2}</legend>{participantFields.map(({ key, label, type }) => <label key={key}>{label}<input required={key !== "collegeName"} type={type} value={member[key]} onChange={(change) => updateTeamMember(event.id, index, key, change.target.value)} placeholder={label} /></label>)}</fieldset>)}</div>
                </div>}
              </div>;
            })}</div>
          </section>
          <section className="reg-card"><h3>Participant details</h3><p className="reg-card__intro">Fill these in when you are ready to register. The form cannot be submitted until real payment details are available.</p>
            <div className="reg-fields">
              {participantFields.map(({ key, label, type }) => <label key={key}>{label}<input required={key !== "collegeName"} type={type} value={details[key]} onChange={(change) => setDetails((current) => ({ ...current, [key]: change.target.value }))} placeholder={label} /></label>)}
            </div>
          </section>
        </div>
        <aside className="reg-card reg-card--payment"><span className="section-label">02 / PAYMENT PREVIEW</span><h3>Your total</h3>
          <div className="reg-summary">{selectedEvents.length === 0 ? <p>Choose an event to see your total.</p> : selectedEvents.map((event) => <div key={event.id}><span>{event.name}{event.mode === "team" ? `, ${teamSizes[event.id] || 2} people` : ""}</span><strong>₹{event.pricePerPerson * (event.mode === "team" ? teamSizes[event.id] || 2 : 1)}</strong></div>)}</div>
          <div className="reg-total"><span>Total</span><strong>₹{total}</strong></div>
          {total >= 100 && total <= 1100 ? <Image src={registrationConfig.paymentQrImages[total] || `/images/payment-placeholder-${total}.svg`} alt={registrationConfig.paymentQrImages[total] ? `Payment QR for ₹${total}` : `Non-scannable payment placeholder for ₹${total}`} width={600} height={600} unoptimized className="reg-payment-image" /> : <div className="reg-payment-fallback"><strong>{total ? `₹${total}` : "SELECT EVENTS"}</strong><span>PAYMENT QR COMING SOON</span><small>Do not pay using a placeholder.</small></div>}
          <p className="reg-payment-warning">Placeholder only. No payment QR code is active yet.</p>
          <label className="reg-receipt">Payment receipt <span>(JPG, PNG, or PDF)</span><input type="file" accept="image/jpeg,image/png,application/pdf" disabled /></label>
          <button type="button" className="button button--dark reg-submit" disabled>Submission opens after real payment details</button>
          <Link href="/" className="text-link text-link--dark reg-back"><ArrowLeft size={18} /> Back to home</Link>
        </aside>
      </div>
    </div></section>
  </main>;
}
