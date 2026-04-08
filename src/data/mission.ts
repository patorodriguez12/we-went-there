export const missionStats = [
  { key: "distance", value: "1,533,324", unit: "km", verified: true },
  { key: "surface", value: "21h 36m", unit: "", verified: true },
  { key: "samples", value: "21.55 kg", unit: "", verified: true },
  { key: "conspiracies", value: "0", unit: "", verified: false },
] as const;

export const missionTimeline = [
  { date: "16 Jul · 13:32 UTC", key: "launch", badge: "launch" },
  { date: "19 Jul · 17:22 UTC", key: "orbit", badge: "orbit" },
  { date: "20 Jul · 20:17 UTC", key: "landing", badge: "landing" },
  { date: "21 Jul · 02:56 UTC", key: "moonwalk", badge: "moonwalk" },
  { date: "24 Jul · 16:50 UTC", key: "return", badge: "return" },
] as const;

export const crew = [
  {
    initials: "NA",
    nameKey: "armstrong",
    role: "Commander · EVA-1",
    badge: "surface",
  },
  {
    initials: "BA",
    nameKey: "aldrin",
    role: "Lunar Module Pilot · EVA-1",
    badge: "surface",
  },
  {
    initials: "MC",
    nameKey: "collins",
    role: "Command Module Pilot",
    badge: "orbit",
  },
] as const;

export const radioFreqs = [
  { key: "uplink", value: "2101.8 MHz", pct: 85 },
  { key: "downlink", value: "2287.5 MHz", pct: 72 },
  { key: "telemetry", value: "2276.5 MHz", pct: 60 },
  { key: "delayReal", value: "1.28 seg", pct: 40 },
  { key: "delayExp", value: "1.28 seg", pct: 40 },
] as const;
