import Nav from "../Nav";

export default function AllMovies() {
  return (
    <main className="min-h-screen bg-[#0a0c0b] text-stone-100">
      <Nav />
      <div className="mx-auto max-w-5xl px-5 py-12">
        <h1 className="text-5xl font-black uppercase tracking-tight">
          All Movies
        </h1>
        <p className="mt-3 text-stone-400">
          Every movie, grouped by year. Coming soon.
        </p>
      </div>
    </main>
  );
}