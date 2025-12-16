import { PageTitle } from "../../../shared/ui/PageTitle";
import { LessonDescription } from "../../../shared/ui/LessonDescription";
import { VideoIframe } from "../../../shared/ui/VideoIframe";
import { useLesson } from "../../../entities/lesson/model/useLesson";
import { VIDEOS } from "../../../shared/config/videos";

export function IntroductionPage() {
  const { lesson, loading, error } = useLesson("introduction");

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;
  if (!lesson) return null;

  return (
    <div className="max-w-5xl mx-auto">
      <PageTitle>{lesson.title}</PageTitle>
      <VideoIframe videoId={VIDEOS.introduction} />
      <LessonDescription text={lesson.description} />
    </div>
  );
}
