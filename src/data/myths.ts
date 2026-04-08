export type Myth = {
  id: string;
  category: "physics" | "photos" | "technology" | "people";
  level: 1 | 2 | 3 | 4 | 5;
};

export const myths: Myth[] = [
  { id: "flag", category: "physics", level: 2 },
  { id: "shadows", category: "photos", level: 3 },
  { id: "radiation", category: "physics", level: 4 },
  { id: "photos", category: "photos", level: 3 },
  { id: "delay", category: "technology", level: 4 },
  { id: "kubrick", category: "people", level: 5 },
  { id: "retroreflector", category: "physics", level: 5 },
  { id: "secret", category: "people", level: 5 },
];
