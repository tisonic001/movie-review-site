export type Section = {
  name: string;
  items: { name: string; score: number }[];
};

export const fullRatings: Record<number, Section[]> = {
  1: [
    {
      name: "Story",
      items: [
        { name: "Story", score: 7 },
        { name: "Screenplay", score: 7 },
        { name: "Dialogues", score: 6 },
        { name: "Climax", score: 8 },
        { name: "Pacing", score: 7 },
        { name: "Originality", score: 6 },
      ],
    },
    {
      name: "Acting",
      items: [
        { name: "Hero acting", score: 8 },
        { name: "Heroine acting", score: 6 },
        { name: "Supporting actors", score: 7 },
        { name: "Villain", score: 8 },
      ],
    },
    {
      name: "Action and Fun",
      items: [
        { name: "Action scenes", score: 9 },
        { name: "Mass moments", score: 9 },
        { name: "Comedy", score: 5 },
        { name: "Emotion", score: 7 },
      ],
    },
    {
      name: "Music",
      items: [
        { name: "Songs", score: 7 },
        { name: "BGM", score: 9 },
      ],
    },
    {
      name: "Visuals",
      items: [
        { name: "Cinematography", score: 8 },
        { name: "Editing", score: 7 },
        { name: "Visual effects", score: 8 },
      ],
    },
    {
      name: "World and Era",
      items: [
        { name: "Setting and era", score: 7 },
        { name: "Era accuracy", score: 6 },
        { name: "Costume", score: 7 },
        { name: "Production design", score: 8 },
        { name: "Cultural feel", score: 8 },
      ],
    },
    {
      name: "Overall",
      items: [
        { name: "Direction", score: 8 },
        { name: "Rewatch value", score: 8 },
      ],
    },
  ],
  2: [
    {
      name: "Story",
      items: [
        { name: "Story", score: 6 },
        { name: "Screenplay", score: 6 },
        { name: "Dialogues", score: 7 },
        { name: "Climax", score: 6 },
        { name: "Pacing", score: 6 },
        { name: "Originality", score: 5 },
      ],
    },
    {
      name: "Acting",
      items: [
        { name: "Hero acting", score: 7 },
        { name: "Heroine acting", score: 7 },
        { name: "Supporting actors", score: 8 },
        { name: "Villain", score: 5 },
      ],
    },
    {
      name: "Action and Fun",
      items: [
        { name: "Action scenes", score: 4 },
        { name: "Mass moments", score: 4 },
        { name: "Comedy", score: 9 },
        { name: "Emotion", score: 8 },
      ],
    },
    {
      name: "Music",
      items: [
        { name: "Songs", score: 8 },
        { name: "BGM", score: 6 },
      ],
    },
    {
      name: "Visuals",
      items: [
        { name: "Cinematography", score: 6 },
        { name: "Editing", score: 7 },
        { name: "Visual effects", score: 4 },
      ],
    },
    {
      name: "World and Era",
      items: [
        { name: "Setting and era", score: 7 },
        { name: "Era accuracy", score: 7 },
        { name: "Costume", score: 7 },
        { name: "Production design", score: 7 },
        { name: "Cultural feel", score: 9 },
      ],
    },
    {
      name: "Overall",
      items: [
        { name: "Direction", score: 7 },
        { name: "Rewatch value", score: 8 },
      ],
    },
  ],
  3: [
    {
      name: "Story",
      items: [
        { name: "Story", score: 4 },
        { name: "Screenplay", score: 4 },
        { name: "Dialogues", score: 5 },
        { name: "Climax", score: 4 },
        { name: "Pacing", score: 3 },
        { name: "Originality", score: 4 },
      ],
    },
    {
      name: "Acting",
      items: [
        { name: "Hero acting", score: 7 },
        { name: "Heroine acting", score: 6 },
        { name: "Supporting actors", score: 6 },
        { name: "Villain", score: 5 },
      ],
    },
    {
      name: "Action and Fun",
      items: [
        { name: "Action scenes", score: 3 },
        { name: "Mass moments", score: 2 },
        { name: "Comedy", score: 2 },
        { name: "Emotion", score: 5 },
      ],
    },
    {
      name: "Music",
      items: [
        { name: "Songs", score: 4 },
        { name: "BGM", score: 5 },
      ],
    },
    {
      name: "Visuals",
      items: [
        { name: "Cinematography", score: 5 },
        { name: "Editing", score: 4 },
        { name: "Visual effects", score: 3 },
      ],
    },
    {
      name: "World and Era",
      items: [
        { name: "Setting and era", score: 5 },
        { name: "Era accuracy", score: 4 },
        { name: "Costume", score: 5 },
        { name: "Production design", score: 5 },
        { name: "Cultural feel", score: 5 },
      ],
    },
    {
      name: "Overall",
      items: [
        { name: "Direction", score: 4 },
        { name: "Rewatch value", score: 3 },
      ],
    },
  ],
};

export function getTopStrengths(
  movieId: number,
  fallback: { name: string; score: number }[]
) {
  const sections = fullRatings[movieId];
  if (!sections) return fallback;

  return sections
    .flatMap((section) => section.items)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function getVerdict(
  movieId: number,
  fallback: string,
  inTheatres: boolean = true
) {
  const sections = fullRatings[movieId];
  if (!sections) return fallback;

  const all = sections.flatMap((section) => section.items);

  const average = (list: { score: number }[]) =>
    list.reduce((sum, item) => sum + item.score, 0) / list.length;

  const theatreNames = [
    "BGM",
    "Action scenes",
    "Mass moments",
    "Visual effects",
    "Cinematography",
  ];
  const theatreItems = all.filter((item) => theatreNames.includes(item.name));

  if (inTheatres && average(theatreItems) >= 8) return "Theatre must-watch";
  if (average(all) >= 6.5) {
    return inTheatres ? "OTT is fine" : "Worth watching on OTT";
  }
  return "Skip";
}