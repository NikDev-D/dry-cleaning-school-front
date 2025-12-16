import type { Lesson } from "./types";

export async function fetchLesson(slug: string): Promise<Lesson> {
  const res = await fetch(`http://localhost:4000/api/lesson/${slug}`);

  if (!res.ok) {
    throw new Error("Не удалось загрузить урок");
  }

  return res.json();
}
