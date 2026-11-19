import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { movies } from "../../movies";
import { fullRatings, getTopStrengths, getVerdict } from "../../ratings";
import SectionChart, {
  sectionColors,
  getSectionAverages,
} from "../../SectionChart";
import Poster from "../../Poster";

export function generateStaticParams() {
  return movies.map((m) => ({ id: String(m.id) }));
}

function badgeStyle(verdict: string) {
  if (verdict === "Theatre must-watch" || verdict === "Worth watching on OTT") {
    return "bg-lime-300 text-black";
  }
  if (verdict === "OTT is fine") return "bg-amber-300 text-black";
  return "bg-rose-500 text-white";
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-stone-400">{label}</dt>
      <dd className="font-medium text-stone-100">{value}</dd>
    </div>
  );
}

async function MovieDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    notFound();
  }

  const sections = fullRatings[movie.id];
  const averages = getSectionAverages(movie.id);
  const topStrengths = getTopStrengths(movie.id, movie.strengths);
  const verdict = getVerdict(movie.id, movie.verdict, movie.inTheatres);

  const whereToWatch = [
    movie.inTheatres ? "In theatres" : "Not in theatres",
    movie.ott ? `On ${movie.ott}` : "Not on OTT yet",
  ].join(", ");

  return (
    <>
      <section className="bg-[radial-gradient(ellipse_at_top_right,rgba(190,242,100,0.22),transparent_60%)]">
        <div className="mx-auto max-w-5xl px-5 py-10">
          <div className="flex flex-col gap-8 sm:flex-row">
            <div className="w-44 shrink-0 sm:w-56">
              <Poster
                id={movie.id}
                title={movie.title}
                language={movie.language}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md px-3 py-1 text-sm font-bold ${badgeStyle(verdict)}`}
                >
                  {verdict}
                </span>
                {!movie.inTheatres && (
                  <span className="rounded-md bg-white/10 px-3 py-1 text-sm font-bold text-stone-200">
                    OTT release
                  </span>
                )}
              </div>
              <h1 className="mt-4 text-5xl font-black uppercase leading-none tracking-tight sm:text-6xl">
                {movie.title}
              </h1>
              <p className="mt-3 text-stone-400">
                {movie.language}, {movie.genres.join(", ")}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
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

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                <Detail label="Release date" value={movie.releaseDate} />
                <Detail label="Runtime" value={movie.runtime} />
                <Detail label="Certificate" value={movie.certificate} />
                <Detail label="Where to watch" value={whereToWatch} />
                <Detail label="Director" value={movie.director} />
                <Detail label="Writer" value={movie.writer} />
                <Detail label="Producer" value={movie.producer} />
                <Detail
                  label="Production company"
                  value={movie.productionCompany}
                />
                <Detail label="Hero" value={movie.hero} />
                <Detail label="Heroine" value={movie.heroine} />
                <Detail label="Villain" value={movie.villain} />
                <Detail label="Comedian" value={movie.comedian} />
                <Detail
                  label="Supporting actors"
                  value={movie.supporting.join(", ")}
                />
                <Detail label="Music director" value={movie.musicDirector} />
                <Detail label="Cinematographer" value={movie.cinematographer} />
                <Detail label="Editor" value={movie.editor} />
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 pb-16">
        {averages && (
          <>
            <h2 className="text-3xl font-black tracking-tight">
              Scores by section
            </h2>
            <div className="mt-4 flex flex-col items-center gap-6 rounded-lg bg-white/5 p-5 sm:flex-row">
              <div className="h-48 w-48 shrink-0">
                <SectionChart movieId={movie.id} />
              </div>
              <ul className="grid w-full gap-2">
                {averages.map((a) => (
                  <li key={a.name} className="flex items-center gap-3">
                    <span
                      className="h-4 w-4 shrink-0 rounded-sm"
                      style={{ backgroundColor: sectionColors[a.name] }}
                    />
                    <span className="flex-1">{a.name}</span>
                    <span className="font-bold text-lime-300">
                      {a.average.toFixed(1)}/10
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {sections && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {sections.map((section) => (
              <div key={section.name} className="rounded-lg bg-white/5 p-5">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <span
                    className="h-4 w-4 rounded-sm"
                    style={{ backgroundColor: sectionColors[section.name] }}
                  />
                  {section.name}
                </h2>
                <div className="mt-3 grid gap-3">
                  {section.items.map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between text-sm">
                        <span>{item.name}</span>
                        <span className="font-bold">{item.score}/10</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-white/10">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${item.score * 10}%`,
                            backgroundColor: sectionColors[section.name],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#0a0c0b] text-stone-100">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <Link
          href="/"
          className="text-lg font-black uppercase tracking-widest text-lime-300"
        >
          Movie Review Site
        </Link>
        <Link href="/" className="text-sm text-stone-400 hover:text-stone-100">
          Back to all movies
        </Link>
      </nav>
      <Suspense fallback={<p className="px-5">Loading movie...</p>}>
        <MovieDetails params={params} />
      </Suspense>
    </main>
  );
}