import { useEffect, useState } from "react";
import { fetchLesson } from "../../../shared/api/fetchLesson";
import type { Lesson } from "../../../shared/api/types";

export function useLesson(slug: string) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchLesson(slug)
      .then((data) => {
        setLesson(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  return { lesson, loading, error };
}
