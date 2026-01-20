import { type Lesson, LessonType } from '@/lib/types';
import { SummarizeButton } from './SummarizeButton';
import { Card, CardContent } from '@/components/ui/card';

interface LessonContentProps {
  lesson: Lesson;
}

export function LessonContent({ lesson }: LessonContentProps) {
  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        {lesson.type === LessonType.Video && (
          <div className="aspect-video">
            <iframe
              className="w-full h-full rounded-lg"
              src={lesson.content}
              title={lesson.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}

        {lesson.type === LessonType.Text && (
          <div className="prose prose-lg max-w-none">
            <p>{lesson.content}</p>
            <div className="mt-8">
              <SummarizeButton lessonContent={lesson.content} />
            </div>
          </div>
        )}

        {lesson.type === LessonType.Quiz && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Quiz Time!</h2>
            <p>Quiz functionality coming soon.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
