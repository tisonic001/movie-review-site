import Nav from "../Nav";
import TasteMatch from "../TasteMatch";
import { loadMovies } from "../lib/loadMovies";

export default function Reviews() {
      const movies = loadMovies();
  return (
    <main className="min-h-screen bg-[#0a0c0b] text-stone-100">
      <Nav />
      <div className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="text-5xl font-black uppercase tracking-tight">
          Rated and Reviewed
        </h1>
        <p className="mt-3 max-w-xl text-stone-400">
          Every movie here is rated on 26 things, from story to songs to
          costumes. Pick what you care about, and see which movies fit your
          taste.
        </p>
        <div className="mt-10">
          <TasteMatch movies={movies} />
        </div>
      </div>
    </main>
  );
}