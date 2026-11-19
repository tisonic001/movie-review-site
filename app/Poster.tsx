const looks = [
  "from-lime-300 to-emerald-600",
  "from-fuchsia-300 to-purple-600",
  "from-amber-300 to-orange-600",
];

export function posterLook(id: number) {
  return looks[(id - 1) % looks.length];
}

export default function Poster({
  id,
  title,
  language,
  size = "normal",
}: {
  id: number;
  title: string;
  language: string;
  size?: "normal" | "small";
}) {
  const titleSize = size === "small" ? "text-base" : "text-2xl";

  return (
    <div
      className={`relative flex aspect-[2/3] w-full flex-col justify-end overflow-hidden rounded-lg bg-gradient-to-br p-3 ${posterLook(id)}`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
      <span className="relative text-xs font-bold uppercase tracking-widest text-white/80">
        {language}
      </span>
      <span
        className={`relative mt-1 font-black uppercase leading-none tracking-tight text-white ${titleSize}`}
      >
        {title}
      </span>
    </div>
  );
}