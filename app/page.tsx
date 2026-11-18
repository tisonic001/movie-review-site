import Link from "next/link";
import { movies } from "./movies";
import { getTopStrengths, getVerdict } from "./ratings";


function verdictStyle(verdict: string) {
  if (verdict === "Theatre must-watch" || verdict === "Worth watching on OTT") {
    return { stripe: "border-l-green-500", badge: "bg-green-400 text-black" };
  }
  if (verdict === "OTT is fine") {
    return { stripe: "border-l-amber-400", badge: "bg-amber-400 text-black" };
  }
  return { stripe: "border-l-rose-600", badge: "bg-rose-600 text-white" };
}

export default function Home() {
  return (
    <main className="min-h-screen bg-violet-50 text-slate-900">
      <header className="bg-violet-700 px-5 py-12 text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight">
            Find movies that fit your taste
          </h1>
          <p className="mt-3 max-w-xl text-violet-100">
            Every movie is rated on 26 things, from story to songs to costumes.
            See what a movie does best before you buy a ticket.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-8">
        <h2 className="text-lg font-semibold text-violet-800">
          Recently released movies 
        </h2>

        <div className="mt-4 grid gap-4">
          {movies.map((movie) => {
            const topStrengths = getTopStrengths(movie.id, movie.strengths);
              const verdict = getVerdict(movie.id, movie.verdict, movie.inTheatres);
            const style = verdictStyle(verdict);

            return (
              <Link
                key={movie.id}
                href={`/movie/${movie.id}`}
                className={`flex gap-4 rounded-lg border-l-4 bg-white p-4 ring-1 ring-violet-200 hover:ring-violet-500 ${style.stripe}`}
              >
                <div className="flex aspect-[2/3] w-24 shrink-0 items-center justify-center rounded-md bg-violet-200 text-sm text-violet-700">
                  Poster
                </div>

                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block rounded-md px-2 py-1 text-sm font-semibold ${style.badge}`}
                  >
                    {verdict}
                  </span>
                                    {!movie.inTheatres && (
                    <span className="ml-2 inline-block rounded-md bg-violet-100 px-2 py-1 text-sm font-semibold text-violet-800">
                      OTT release
                    </span>
                  )}
                  <h3 className="mt-2 text-2xl font-semibold">{movie.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {movie.language}, {movie.genres.join(", ")}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {topStrengths.map((s) => (
                      <span
                        key={s.name}
                        className="rounded-md bg-violet-100 px-3 py-1 text-sm text-violet-900"
                      >
                        {s.name}{" "}
                        <strong className="text-fuchsia-700">{s.score}</strong>
                      </span>
                    ))}
                  </div>
                </div>

              
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}