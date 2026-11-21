import Link from "next/link";
import Nav from "./Nav";
import Poster from "./Poster";
import HeroCarousel from "./HeroCarousel";
import { loadMovies, type Movie } from "./lib/loadMovies";
import { formatDate } from "./lib/formatDate";

function MovieCard({ movie, note }: { movie: Movie; note: string }) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="block w-36 shrink-0 snap-start"
    >
      <Poster
        id={movie.id}
        title={movie.title}
        language={movie.language}
        size="small"
      />
      <h3 className="mt-2 text-sm font-bold">{movie.title}</h3>
      <p className="text-xs text-stone-400">{note}</p>
    </Link>
  );
}

export default function Home() {
  const movies = loadMovies();

  const released = movies
    .filter((m) => m.status === "released")
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));

  const comingSoon = movies
    .filter((m) => m.status === "coming-soon")
    .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));

  return (
    <main className="min-h-screen bg-[#0a0c0b] text-stone-100">
      <Nav />
      <HeroCarousel slides={released.slice(0, 5)} />

      <div className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="text-3xl font-black tracking-tight">Recently released</h2>
        <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-4">
          {released.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              note={formatDate(movie.releaseDate)}
            />
          ))}
        </div>

        {comingSoon.length > 0 && (
          <>
            <h2 className="mt-12 text-3xl font-black tracking-tight">
              Coming soon
            </h2>
            <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-4">
              {comingSoon.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  note={`Releases ${formatDate(movie.releaseDate)}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}