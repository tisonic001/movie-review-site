import { Suspense } from "react";
import Link from "next/link";
import Nav from "../Nav";
import Poster from "../Poster";
import { loadMovies } from "../lib/loadMovies";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function FilterLink({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-semibold ${
        active
          ? "bg-lime-300 text-black"
          : "bg-white/10 text-stone-200 hover:bg-white/20"
      }`}
    >
      {label}
    </Link>
  );
}

async function MovieList({
  searchParams,
}: {
  searchParams: Promise<{ language?: string }>;
}) {
  const { language } = await searchParams;

  const all = loadMovies().sort((a, b) =>
    b.releaseDate.localeCompare(a.releaseDate)
  );

  const languages = Array.from(
    new Set(all.flatMap((m) => [m.language, ...m.releasedIn]))
  ).sort();

  const movies = language
    ? all.filter(
        (m) => m.language === language || m.releasedIn.includes(language)
      )
    : all;

  const years = Array.from(
    new Set(movies.map((m) => m.releaseDate.slice(0, 4)))
  ).sort((a, b) => Number(b) - Number(a));

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2">
        <FilterLink label="All" href="/movies" active={!language} />
        {languages.map((l) => (
          <FilterLink
            key={l}
            label={l}
            href={`/movies?language=${encodeURIComponent(l)}`}
            active={language === l}
          />
        ))}
      </div>

      {movies.length === 0 && (
        <p className="mt-10 text-stone-400">No movies in this language yet.</p>
      )}

      {years.map((year) => (
        <section key={year} className="mt-12">
          <h2 className="text-3xl font-black tracking-tight text-lime-300">
            {year}
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {movies
              .filter((m) => m.releaseDate.startsWith(year))
              .map((movie) => (
                <Link
                  key={movie.id}
                  href={`/movie/${movie.id}`}
                  className="block"
                >
                  <Poster
                    id={movie.id}
                    title={movie.title}
                    language={movie.language}
                    size="small"
                  />
                  <h3 className="mt-2 text-sm font-bold">{movie.title}</h3>
                  <p className="text-xs text-stone-400">
                    {movie.language}, {formatDate(movie.releaseDate)}
                  </p>
                  {movie.releasedIn.length > 0 && (
                    <p className="text-xs text-stone-400">
                      Also in {movie.releasedIn.join(", ")}
                    </p>
                  )}
                  {movie.status === "coming-soon" && (
                    <span className="mt-1 inline-block rounded bg-lime-300 px-2 py-0.5 text-xs font-bold text-black">
                      Coming soon
                    </span>
                  )}
                </Link>
              ))}
          </div>
        </section>
      ))}
    </>
  );
}

export default function AllMovies({
  searchParams,
}: {
  searchParams: Promise<{ language?: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#0a0c0b] text-stone-100">
      <Nav />
      <div className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="text-5xl font-black uppercase tracking-tight">
          All Movies
        </h1>
        <p className="mt-3 text-stone-400">Every movie, grouped by year.</p>
        <Suspense
          fallback={<p className="mt-6 text-stone-400">Loading movies...</p>}
        >
          <MovieList searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}