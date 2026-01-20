'use client';
import Link from 'next/link';
import {
  PlayCircle,
  FileText,
  HelpCircle,
  CheckCircle,
  Circle,
} from 'lucide-react';
import { usePathname } from 'next/navigation';

import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { type Course, type Lesson, LessonType } from '@/lib/types';
import { cn } from '@/lib/utils';

interface LessonSidebarProps {
  course: Course;
  activeLessonId: string;
}

const lessonIcons = {
  [LessonType.Video]: <PlayCircle className="h-4 w-4 shrink-0" />,
  [LessonType.Text]: <FileText className="h-4 w-4 shrink-0" />,
  [LessonType.Quiz]: <HelpCircle className="h-4 w-4 shrink-0" />,
};

export function LessonSidebar({ course, activeLessonId }: LessonSidebarProps) {
  const pathname = usePathname();

  const totalLessons = course.lessons.length;
  const completedLessons = course.lessons.filter((l) => l.isCompleted).length;
  const courseProgress = (completedLessons / totalLessons) * 100;

  return (
    <>
      <SidebarHeader>
        <div className="flex flex-col gap-2 p-2">
          <Link href={`/courses/${course.id}`}>
            <h2 className="font-semibold font-headline text-lg hover:underline">
              {course.title}
            </h2>
          </Link>
          <div className="space-y-2">
            <Progress value={courseProgress} className="h-2" />
            <p className="text-xs text-sidebar-foreground/70">
              {completedLessons} of {totalLessons} completed
            </p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {course.lessons.map((lesson) => {
            const isActive = lesson.id === activeLessonId;
            return (
              <SidebarMenuItem key={lesson.id}>
                <Link
                  href={`/courses/${course.id}/lessons/${lesson.id}`}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-md p-2 text-left text-sm transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground font-semibold'
                      : 'hover:bg-sidebar-accent/50 text-sidebar-foreground',
                  )}
                >
                  {lessonIcons[lesson.type]}
                  <span className="flex-grow truncate">{lesson.title}</span>
                  {lesson.isCompleted ? (
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-400" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-sidebar-foreground/30" />
                  )}
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
