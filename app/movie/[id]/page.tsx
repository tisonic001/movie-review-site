import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadMovies } from "../../lib/loadMovies";
import { formatDate } from "../../lib/formatDate";
import { fullRatings } from "../../ratings";
import Nav from "../../Nav";
import Poster from "../../Poster";

export function generateStaticParams() {
  return loadMovies().map((m) => ({ id: String(m.id) }));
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
  const movie = loadMovies().find((m) => m.id === Number(id));

  if (!movie) {
    notFound();
  }

  const rated = Boolean(fullRatings[movie.id]);

  const comingSoon = movie.status === "coming-soon";

  const whereToWatch = comingSoon
    ? "Not released yet"
    : [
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
              <span className="inline-block rounded-md bg-lime-300 px-3 py-1 text-sm font-bold text-black">
                {comingSoon
                  ? "Coming soon"
                  : movie.inTheatres
                    ? "In theatres"
                    : "OTT release"}
              </span>
              <h1 className="mt-4 text-5xl font-black uppercase leading-none tracking-tight sm:text-6xl">
                {movie.title}
              </h1>
              <p className="mt-3 text-stone-400">
                {movie.language}, {movie.genres.join(", ")}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                <Detail
                  label="Release date"
                  value={formatDate(movie.releaseDate)}
                />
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
        <div className="rounded-lg bg-white/5 p-5">
          {rated ? (
            <>
              <h2 className="text-2xl font-black">Ratings and reviews</h2>
              <p className="mt-1 text-stone-400">
                See how this movie scores on 26 things, from story to songs to
                costumes.
              </p>
              <Link
                href={`/movie/${movie.id}/reviews`}
                className="mt-4 inline-block rounded-full bg-lime-300 px-6 py-3 font-bold text-black hover:bg-lime-200"
              >
                See ratings and reviews
              </Link>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-black">Not rated yet</h2>
              <p className="mt-1 text-stone-400">
                Ratings will appear here after critics and users review this
                movie.
              </p>
            </>
          )}
        </div>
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
      <Nav />
      <Suspense fallback={<p className="px-5">Loading movie...</p>}>
        <MovieDetails params={params} />
      </Suspense>
    </main>
  );
}