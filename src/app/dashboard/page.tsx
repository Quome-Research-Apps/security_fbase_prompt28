import Link from 'next/link';
import Image from 'next/image';
import { courses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  // Mock: Assume user is enrolled in these courses
  const enrolledCourses = courses.slice(0, 2);

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline mb-2">
          My Dashboard
        </h1>
        <p className="text-lg text-muted-foreground">
          Welcome back! Continue your learning journey.
        </p>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold font-headline mb-4">My Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrolledCourses.map((course) => {
              const totalLessons = course.lessons.length;
              const completedLessons = course.lessons.filter(
                (l) => l.isCompleted
              ).length;
              const progress = (completedLessons / totalLessons) * 100;

              return (
                <Card key={course.id} className="flex flex-col">
                  <CardHeader className="p-0">
                    <Link href={`/courses/${course.id}`}>
                      <div className="relative h-48 w-full">
                        <Image
                          src={course.imageUrl}
                          alt={course.title}
                          fill
                          className="object-cover rounded-t-lg"
                        />
                      </div>
                    </Link>
                  </CardHeader>
                  <CardContent className="p-4 flex-grow">
                    <CardTitle className="text-lg font-headline mb-2">
                      <Link href={`/courses/${course.id}`}>{course.title}</Link>
                    </CardTitle>
                    <CardDescription>
                      by {course.instructor.name}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="p-4 flex flex-col gap-2">
                    <div className="w-full">
                      <Progress value={progress} className="h-2" />
                      <p className="text-sm text-muted-foreground mt-2">
                        {completedLessons} / {totalLessons} lessons completed
                      </p>
                    </div>
                    <Button asChild className="w-full mt-2">
                      <Link href={`/courses/${course.id}/lessons/${course.lessons.find(l => !l.isCompleted)?.id || course.lessons[0].id}`}>
                        {progress > 0 ? 'Continue Learning' : 'Start Course'}
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
