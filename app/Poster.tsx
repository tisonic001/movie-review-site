const looks = [
  "from-lime-300 to-emerald-600",
  "from-fuchsia-300 to-purple-600",
  "from-amber-300 to-orange-600",
];

export default function Poster({
  id,
  title,
  language,
}: {
  id: number;
  title: string;
  language: string;
}) {
  const look = looks[(id - 1) % looks.length];

  return (
    <div
      className={`relative flex aspect-[2/3] w-full flex-col justify-end overflow-hidden rounded-lg bg-gradient-to-br p-3 ${look}`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
      <span className="relative text-xs font-bold uppercase tracking-widest text-white/80">
        {language}
      </span>
      <span className="relative mt-1 text-2xl font-black uppercase leading-none tracking-tight text-white">
        {title}
      </span>
    </div>
  );
}