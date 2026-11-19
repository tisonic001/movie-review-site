import { fullRatings } from "./ratings";

export const sectionColors: Record<string, string> = {
  Story: "#2563eb",
  Acting: "#ea580c",
  "Action and Fun": "#c026d3",
  Music: "#0891b2",
  Visuals: "#65a30d",
  "World and Era": "#b45309",
  Overall: "#64748b",
};

export function getSectionAverages(movieId: number) {
  const sections = fullRatings[movieId];
  if (!sections) return null;

  return sections.map((section) => ({
    name: section.name,
    average:
      section.items.reduce((sum, item) => sum + item.score, 0) /
      section.items.length,
  }));
}

function point(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: 50 + radius * Math.cos(rad), y: 50 + radius * Math.sin(rad) };
}

export default function SectionChart({ movieId }: { movieId: number }) {
  const averages = getSectionAverages(movieId);
  if (!averages) return null;

  const maxRadius = 46;
  const step = 360 / averages.length;

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label="Average score for each section"
      className="h-full w-full"
    >
      <circle cx="50" cy="50" r={maxRadius} fill="#1c1f1d" stroke="#3a3f3c" />
      {averages.map((item, i) => {
        const radius = (item.average / 10) * maxRadius;
        const start = point(-90 + i * step, radius);
        const end = point(-90 + (i + 1) * step, radius);

        return (
          <path
            key={item.name}
            d={`M 50 50 L ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y} Z`}
            fill={sectionColors[item.name]}
            stroke="#0a0c0b"
            strokeWidth="1"
          >
            <title>{`${item.name}: ${item.average.toFixed(1)}/10`}</title>
          </path>
        );
      })}
    </svg>
  );
}