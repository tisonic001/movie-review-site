import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { movies } from "../../movies";
import { fullRatings, getTopStrengths, getVerdict } from "../../ratings";
import SectionChart, {
  sectionColors,
  getSectionAverages,
} from "../../SectionChart";

export function generateStaticParams() {
  return movies.map((m) => ({ id: String(m.id) }));
}

function verdictBadge(verdict: string) {
  if (verdict === "Theatre must-watch" || verdict === "Worth watching on OTT")
    return "bg-green-400 text-black";
  if (verdict === "OTT is fine") return "bg-amber-400 text-black";
  return "bg-rose-600 text-white";
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="font-medium">{value}</dd>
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
      <Link href="/" className="text-sm text-violet-700 hover:underline">
        Back to all movies
      </Link>

      <div className="mt-4 flex flex-col gap-6 sm:flex-row">
        <div className="flex aspect-[2/3] w-44 shrink-0 items-center justify-center rounded-lg bg-violet-200 text-violet-700">
          Poster
        </div>

        <div>
          <span
            className={`inline-block rounded-md px-2 py-1 text-sm font-semibold ${verdictBadge(verdict)}`}
          >
            {verdict}
          </span>
                    {!movie.inTheatres && (
            <span className="ml-2 inline-block rounded-md bg-violet-100 px-2 py-1 text-sm font-semibold text-violet-800">
              OTT release
            </span>
          )}
          <h1 className="mt-3 text-3xl font-bold">{movie.title}</h1>
          <p className="mt-1 text-sm text-slate-600">
            {movie.language}, {movie.genres.join(", ")}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
            <Detail label="Release date" value={movie.releaseDate} />
            <Detail label="Runtime" value={movie.runtime} />
            <Detail label="Certificate" value={movie.certificate} />
            <Detail label="Where to watch" value={whereToWatch} />
            <Detail label="Director" value={movie.director} />
            <Detail label="Writer" value={movie.writer} />
            <Detail label="Producer" value={movie.producer} />
            <Detail label="Production company" value={movie.productionCompany} />
            <Detail label="Hero" value={movie.hero} />
            <Detail label="Heroine" value={movie.heroine} />
            <Detail label="Villain" value={movie.villain} />
            <Detail label="Comedian" value={movie.comedian} />
            <Detail label="Supporting actors" value={movie.supporting.join(", ")} />
            <Detail label="Music director" value={movie.musicDirector} />
            <Detail label="Cinematographer" value={movie.cinematographer} />
            <Detail label="Editor" value={movie.editor} />
          </dl>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Top strengths</h2>
      <ul className="mt-2 list-disc pl-6">
        {topStrengths.map((s) => (
          <li key={s.name}>
            {s.name}: {s.score}/10
          </li>
        ))}
      </ul>

      {averages && (
        <>
          <h2 className="mt-8 text-xl font-semibold">Scores by section</h2>
          <div className="mt-3 flex flex-col items-center gap-6 sm:flex-row">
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
                  <span className="font-semibold">
                    {a.average.toFixed(1)}/10
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {sections && (
        <div className="mt-8 grid gap-6">
          {sections.map((section) => (
            <div key={section.name}>
              <h2 className="flex items-center gap-2 text-xl font-semibold">
                <span
                  className="h-4 w-4 rounded-sm"
                  style={{ backgroundColor: sectionColors[section.name] }}
                />
                {section.name}
              </h2>
              <div className="mt-2 grid gap-2">
                {section.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm">
                      <span>{item.name}</span>
                      <span>{item.score}/10</span>
                    </div>
                    <div className="mt-1 h-2 rounded bg-violet-100">
                      <div
                        className="h-2 rounded"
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
    </>
  );
}

export default function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-violet-50 text-slate-900">
      <div className="mx-auto max-w-3xl px-5 py-8">
        <Suspense fallback={<p>Loading movie...</p>}>
          <MovieDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}