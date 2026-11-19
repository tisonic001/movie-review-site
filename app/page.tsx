import Link from "next/link";
import { movies } from "./movies";
import { getTopStrengths, getVerdict } from "./ratings";
import { getSectionAverages } from "./SectionChart";
import TasteMatch from "./TasteMatch";
import Poster from "./Poster";

function overall(movieId: number) {
  const averages = getSectionAverages(movieId);
  if (!averages) return 0;
  return averages.reduce((sum, a) => sum + a.average, 0) / averages.length;
}

function badgeStyle(verdict: string) {
  if (verdict === "Theatre must-watch" || verdict === "Worth watching on OTT") {
    return "bg-lime-300 text-black";
  }
  if (verdict === "OTT is fine") return "bg-amber-300 text-black";
  return "bg-rose-500 text-white";
}

export default function Home() {
  const featured = [...movies].sort((a, b) => overall(b.id) - overall(a.id))[0];
  const verdict = getVerdict(featured.id, featured.verdict, featured.inTheatres);
  const topStrengths = getTopStrengths(featured.id, featured.strengths);

  return (
    <main className="min-h-screen bg-[#0a0c0b] text-stone-100">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="text-lg font-black uppercase tracking-widest text-lime-300">
          Movie Review Site
        </span>
        <span className="text-sm text-stone-400">Indian movies, rated your way</span>
      </nav>

      <section className="bg-[radial-gradient(ellipse_at_top_right,rgba(190,242,100,0.22),transparent_60%)]">
        <div className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-8 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-stone-400">
              Top pick right now
            </p>
            <h1 className="mt-3 text-5xl font-black uppercase leading-none tracking-tight sm:text-6xl">
              {featured.title}
            </h1>
            <p className="mt-3 text-stone-400">
              {featured.language}, {featured.genres.join(", ")}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md px-3 py-1 text-sm font-bold ${badgeStyle(verdict)}`}
              >
                {verdict}
              </span>
              {topStrengths.map((s) => (
                <span
                  key={s.name}
                  className="rounded-md bg-white/10 px-3 py-1 text-sm"
                >
                  {s.name}{" "}
                  <strong className="text-lime-300">{s.score}</strong>
                </span>
              ))}
            </div>
            <Link
              href={`/movie/${featured.id}`}
              className="mt-6 inline-block rounded-full bg-lime-300 px-6 py-3 font-bold text-black hover:bg-lime-200"
            >
              See the full review
            </Link>
          </div>
          <div className="w-44 shrink-0 sm:w-56">
            <Poster
              id={featured.id}
              title={featured.title}
              language={featured.language}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 py-12">
        <TasteMatch />
      </div>
    </main>
  );
}