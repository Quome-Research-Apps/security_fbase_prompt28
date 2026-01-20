import { notFound } from 'next/navigation';
import { courses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { LessonSidebar } from '@/components/lesson/LessonSidebar';
import { LessonContent } from '@/components/lesson/LessonContent';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LessonPage({
  params,
}: {
  params: { courseId: string; lessonId: string };
}) {
  const course = courses.find((c) => c.id === params.courseId);
  if (!course) notFound();

  const lessonIndex = course.lessons.findIndex((l) => l.id === params.lessonId);
  if (lessonIndex === -1) notFound();

  const lesson = course.lessons[lessonIndex];
  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson =
    lessonIndex < course.lessons.length - 1
      ? course.lessons[lessonIndex + 1]
      : null;

  return (
    <SidebarProvider>
      <div className="flex-1">
        <Sidebar>
          <LessonSidebar course={course} activeLessonId={params.lessonId} />
        </Sidebar>
        <SidebarInset>
          <div className="bg-card shadow-sm">
            <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="font-semibold font-headline text-lg truncate">
                  {lesson.title}
                </h1>
              </div>
              <div className="flex items-center gap-2">
                {prevLesson && (
                  <Button variant="outline" size="icon" asChild>
                    <Link
                      href={`/courses/${course.id}/lessons/${prevLesson.id}`}
                      title="Previous Lesson"
                    >
                      <ArrowLeft />
                    </Link>
                  </Button>
                )}
                {nextLesson && (
                  <Button variant="outline" size="icon" asChild>
                    <Link
                      href={`/courses/${course.id}/lessons/${nextLesson.id}`}
                      title="Next Lesson"
                    >
                      <ArrowRight />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
          <div className="p-4 md:p-8">
            <LessonContent lesson={lesson} />
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
