"use client";

import { useState } from "react";
import Link from "next/link";
import { movies } from "./movies";
import { getTopStrengths, getVerdict } from "./ratings";
import { getSectionAverages, sectionColors } from "./SectionChart";

function verdictStyle(verdict: string) {
  if (verdict === "Theatre must-watch" || verdict === "Worth watching on OTT") {
    return { stripe: "border-l-green-500", badge: "bg-green-400 text-black" };
  }
  if (verdict === "OTT is fine") {
    return { stripe: "border-l-amber-400", badge: "bg-amber-400 text-black" };
  }
  return { stripe: "border-l-rose-600", badge: "bg-rose-600 text-white" };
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

export default function TasteMatch() {
  const [picked, setPicked] = useState<string[]>([]);
    const sortedMovies = [...movies].sort(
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
      <h2 className="text-lg font-semibold text-violet-800">
        What do you care about in a movie?
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Pick one or more. Each movie shows how well it matches you.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {Object.keys(sectionColors).map((name) => {
          const on = picked.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(name)}
              className="rounded-md px-3 py-1 text-sm font-semibold ring-1 ring-violet-300"
              style={
                on
                  ? { backgroundColor: sectionColors[name], color: "white" }
                  : { backgroundColor: "white", color: "#1e293b" }
              }
            >
              {name}
            </button>
          );
        })}
      </div>

      <h2 className="mt-10 text-lg font-semibold text-violet-800">
        Recently released movies
      </h2>

      <div className="mt-4 grid gap-4">
        {sortedMovies.map((movie) => {
          const topStrengths = getTopStrengths(movie.id, movie.strengths);
          const verdict = getVerdict(movie.id, movie.verdict, movie.inTheatres);
          const style = verdictStyle(verdict);
          const match = matchFor(movie.id, picked);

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

              {match !== null && (
                <div className="shrink-0 text-right">
                  <div className="text-3xl font-bold text-fuchsia-700">
                    {match}%
                  </div>
                  <div className="text-xs text-slate-600">match for you</div>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </>
  );
}