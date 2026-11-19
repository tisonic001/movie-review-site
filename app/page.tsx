import TasteMatch from "./TasteMatch";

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
        <TasteMatch />
      </div>
    </main>
  );
}