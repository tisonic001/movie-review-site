import fs from "node:fs";
import path from "node:path";

export type Movie = {
  id: number;
  status: "released" | "coming-soon";
  title: string;
  language: string;
    releasedIn: string[];
  genres: string[];
  releaseDate: string;
  runtime: string;
  certificate: string;
  director: string;
  writer: string;
  producer: string;
  productionCompany: string;
  hero: string;
  heroine: string;
  villain: string;
  comedian: string;
  supporting: string[];
  musicDirector: string;
  cinematographer: string;
  editor: string;
  inTheatres: boolean;
  ott: string | null;
  poster: string | null;
};

const moviesDir = path.join(process.cwd(), "data", "movies");

export function loadMovies(): Movie[] {
  const result: Movie[] = [];
  const seenIds = new Map<number, string>();

  for (const folder of fs.readdirSync(moviesDir, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue;

    const language =
      folder.name.charAt(0).toUpperCase() + folder.name.slice(1);

    for (const file of fs.readdirSync(path.join(moviesDir, folder.name))) {
      if (!file.endsWith(".json") || file.startsWith("_")) continue;

      const location = `data/movies/${folder.name}/${file}`;
      let data: Omit<Movie, "language" | "releasedIn"> & {
        releasedIn?: string[];
      };

      try {
        data = JSON.parse(
          fs.readFileSync(path.join(moviesDir, folder.name, file), "utf8")
        );
      } catch {
        throw new Error(
          `Cannot read ${location}. Check for a missing comma, quote, or bracket, or an extra comma at the end of a line.`
        );
      }

      if (typeof data.id !== "number" || !data.title || !data.releaseDate) {
        throw new Error(
          `${location} needs an id (a number), a title, and a releaseDate.`
        );
      }

      const previous = seenIds.get(data.id);
      if (previous) {
        throw new Error(
          `Two movies use id ${data.id}: ${previous} and ${location}. Give one of them a new id.`
        );
      }
      seenIds.set(data.id, location);

      result.push({ ...data, releasedIn: data.releasedIn ?? [], language });
    }
  }

  return result;
}