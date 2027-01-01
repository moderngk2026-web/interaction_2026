export type RegistrationEvent = {
  id: number;
  code: string;
  name: string;
  mode: "individual" | "team";
  pricePerPerson: number;
  minTeamSize?: number;
  maxTeamSize?: number;
};

// Add only the confirmed Interaction 2027 programme and payment details here.
// Keeping these values together lets the form and API use the same rules.
export const registrationConfig: {
  events: RegistrationEvent[];
  upiId: string;
  payeeName: string;
  paymentQrImages: Record<number, string>;
  instructions: string[];
  receiptRequired: boolean;
} = {
  events: [
    { id: 1, code: "01", name: "Bug Hunt", mode: "individual", pricePerPerson: 100 },
    { id: 2, code: "02", name: "Gamer Strike", mode: "team", pricePerPerson: 100, minTeamSize: 2, maxTeamSize: 4 },
    { id: 3, code: "03", name: "Web Craft Challenge", mode: "individual", pricePerPerson: 100 },
    { id: 4, code: "04", name: "Mind Marathon", mode: "team", pricePerPerson: 100, minTeamSize: 2, maxTeamSize: 4 },
    { id: 5, code: "05", name: "Tech Talent Hunt", mode: "individual", pricePerPerson: 100 },
  ],
  upiId: "",
  payeeName: "",
  paymentQrImages: {},
  instructions: [],
  receiptRequired: true,
};

const possibleTotals = registrationConfig.events.reduce((totals, event) => {
  const eventAmounts = event.mode === "team"
    ? Array.from({ length: (event.maxTeamSize || 0) - (event.minTeamSize || 0) + 1 }, (_, index) => ((event.minTeamSize || 0) + index) * event.pricePerPerson)
    : [event.pricePerPerson];
  return new Set([...totals, ...[...totals].flatMap((total) => eventAmounts.map((amount) => total + amount))]);
}, new Set<number>([0]));

export const registrationReady =
  registrationConfig.events.length > 0 &&
  registrationConfig.events.every((event) =>
    event.mode === "individual" ||
    Boolean(event.minTeamSize && event.maxTeamSize && event.minTeamSize <= event.maxTeamSize),
  ) &&
  [...possibleTotals].filter((amount) => amount > 0).every((amount) => Boolean(registrationConfig.paymentQrImages[amount]));
