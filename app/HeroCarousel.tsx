"use client";

import { useState } from "react";
import Link from "next/link";
import { movies } from "./movies";
import { posterLook } from "./Poster";

const slides = movies
  .filter((m) => m.status === "released")
  .sort(
    (a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  )
  .slice(0, 5);

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const movie = slides[index];

  function go(step: number) {
    setIndex((current) => (current + step + slides.length) % slides.length);
  }

  return (
    <section className="relative overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${posterLook(movie.id)}`}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0c0b] to-transparent" />

      <div
        key={movie.id}
        className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 sm:pt-24"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-lime-300 px-3 py-1 text-sm font-bold text-black">
            {movie.inTheatres ? "In theatres" : "OTT release"}
          </span>
          <span className="text-sm text-stone-200">
            Released {movie.releaseDate}
          </span>
        </div>

        <h1 className="mt-4 max-w-2xl text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl">
          {movie.title}
        </h1>
        <p className="mt-3 text-stone-200">
          {movie.language}, {movie.genres.join(", ")}
        </p>

        <dl className="mt-6 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div>
            <dt className="text-stone-300/70">Director</dt>
            <dd className="font-semibold">{movie.director}</dd>
          </div>
          <div>
            <dt className="text-stone-300/70">Starring</dt>
            <dd className="font-semibold">
              {movie.hero}, {movie.heroine}
            </dd>
          </div>
          <div>
            <dt className="text-stone-300/70">Music director</dt>
            <dd className="font-semibold">{movie.musicDirector}</dd>
          </div>
          <div>
            <dt className="text-stone-300/70">Runtime and certificate</dt>
            <dd className="font-semibold">
              {movie.runtime}, {movie.certificate}
            </dd>
          </div>
        </dl>

        <Link
          href={`/movie/${movie.id}`}
          className="mt-8 inline-block rounded-full bg-lime-300 px-6 py-3 font-bold text-black hover:bg-lime-200"
        >
          See details
        </Link>

        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.title}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full ${
                  i === index ? "w-8 bg-lime-300" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous movie"
              onClick={() => go(-1)}
              className="h-11 w-11 rounded-full bg-black/40 text-2xl ring-1 ring-white/30 hover:bg-black/60"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next movie"
              onClick={() => go(1)}
              className="h-11 w-11 rounded-full bg-black/40 text-2xl ring-1 ring-white/30 hover:bg-black/60"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}