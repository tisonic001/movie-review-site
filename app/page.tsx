import Link from "next/link";
import { movies } from "./movies";
import Nav from "./Nav";
import Poster from "./Poster";
import HeroCarousel from "./HeroCarousel";

function time(date: string) {
  return new Date(date).getTime();
}

const released = movies
  .filter((m) => m.status === "released")
  .sort((a, b) => time(b.releaseDate) - time(a.releaseDate));

const comingSoon = movies
  .filter((m) => m.status === "coming-soon")
  .sort((a, b) => time(a.releaseDate) - time(b.releaseDate));

function MovieCard({
  movie,
  note,
}: {
  movie: (typeof movies)[number];
  note: string;
}) {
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
  return (
    <main className="min-h-screen bg-[#0a0c0b] text-stone-100">
      <Nav />
      <HeroCarousel />

      <div className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="text-3xl font-black tracking-tight">Recently released</h2>
        <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-4">
          {released.map((movie) => (
            <MovieCard key={movie.id} movie={movie} note={movie.releaseDate} />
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
                  note={`Releases ${movie.releaseDate}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}