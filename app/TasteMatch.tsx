"use client";

import { useState } from "react";
import Link from "next/link";
import type { Movie } from "./lib/loadMovies";
import { fullRatings, getTopStrengths, getVerdict } from "./ratings";
import { getSectionAverages, sectionColors } from "./SectionChart";
import Poster from "./Poster";

function badgeStyle(verdict: string) {
  if (verdict === "Theatre must-watch" || verdict === "Worth watching on OTT") {
    return "bg-lime-300 text-black";
  }
  if (verdict === "OTT is fine") return "bg-amber-300 text-black";
  return "bg-rose-500 text-white";
}

function matchFor(movieId: number, picked: string[]) {
  const averages = getSectionAverages(movieId);
  if (!averages || picked.length === 0) return null;

  const chosen = averages.filter((a) => picked.includes(a.name));
  if (chosen.length === 0) return null;

  const average =
    chosen.reduce((sum, a) => sum + a.average, 0) / chosen.length;
  return Math.round(average * 10);
}

function Strip({ movieId }: { movieId: number }) {
  const averages = getSectionAverages(movieId);
  if (!averages) return null;

  return (
    <div className="mt-3 flex gap-1">
      {averages.map((a) => (
        <div
          key={a.name}
          title={`${a.name}: ${a.average.toFixed(1)}/10`}
          className="h-1.5 flex-1 rounded-full"
          style={{
            backgroundColor: sectionColors[a.name],
            opacity: 0.3 + 0.7 * (a.average / 10),
          }}
        />
      ))}
    </div>
  );
}

export default function TasteMatch({ movies }: { movies: Movie[] }) {
  const [picked, setPicked] = useState<string[]>([]);

  const sortedMovies = movies.filter((m) => fullRatings[m.id]).sort(
    (a, b) => (matchFor(b.id, picked) ?? 0) - (matchFor(a.id, picked) ?? 0)
  );

  function toggle(name: string) {
    setPicked((current) =>
      current.includes(name)
        ? current.filter((n) => n !== name)
        : [...current, name]
    );
  }

  return (
    <>
      <h2 className="text-3xl font-black tracking-tight">
        What do you care about in a movie?
      </h2>
      <p className="mt-2 text-stone-400">
        Pick one or more. Every movie shows how well it matches you.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.keys(sectionColors).map((name) => {
          const on = picked.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(name)}
              className="rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-white/20"
              style={
                on
                  ? { backgroundColor: sectionColors[name], color: "white" }
                  : { backgroundColor: "rgba(255,255,255,0.08)", color: "#e7e5e4" }
              }
            >
              {name}
            </button>
          );
        })}
      </div>

      <h2 className="mt-12 text-3xl font-black tracking-tight">
        Rated movies
      </h2>

      <div className="mt-5 flex snap-x gap-5 overflow-x-auto pb-4">
        {sortedMovies.map((movie) => {
          const topStrengths = getTopStrengths(movie.id);
          const verdict = getVerdict(movie.id, movie.inTheatres);
          const match = matchFor(movie.id, picked);

          return (
            <Link
              key={movie.id}
              href={`/movie/${movie.id}/reviews`}
              className="block w-56 shrink-0 snap-start"
            >
              <div className="relative">
                <Poster
                  id={movie.id}
                  title={movie.title}
                  language={movie.language}
                />
                {match !== null && (
                  <span className="absolute right-2 top-2 rounded-md bg-lime-300 px-2 py-1 text-sm font-bold text-black">
                    {match}% match
                  </span>
                )}
              </div>
              <Strip movieId={movie.id} />
              <div className="mt-3">
                <span
                  className={`inline-block rounded-md px-2 py-1 text-xs font-bold ${badgeStyle(verdict)}`}
                >
                  {verdict}
                </span>
                {!movie.inTheatres && (
                  <span className="ml-2 inline-block rounded-md bg-white/10 px-2 py-1 text-xs font-bold text-stone-200">
                    OTT release
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-lg font-bold">{movie.title}</h3>
              <p className="text-sm text-stone-400">
                {movie.genres.join(", ")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {topStrengths.map((s) => (
                  <span
                    key={s.name}
                    className="rounded bg-white/10 px-2 py-0.5 text-xs text-stone-200"
                  >
                    {s.name}{" "}
                    <strong className="text-lime-300">{s.score}</strong>
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}