import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { courses } from '@/lib/data';
import {
  PlayCircle,
  FileText,
  HelpCircle,
  CheckCircle,
  Circle,
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { StarRating } from '@/components/course/StarRating';
import { LessonType } from '@/lib/types';

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    notFound();
  }

  const lessonIcons = {
    [LessonType.Video]: <PlayCircle className="h-5 w-5 text-muted-foreground" />,
    [LessonType.Text]: <FileText className="h-5 w-5 text-muted-foreground" />,
    [LessonType.Quiz]: <HelpCircle className="h-5 w-5 text-muted-foreground" />,
  };

  const totalLessons = course.lessons.length;
  const completedLessons = course.lessons.filter(l => l.isCompleted).length;
  const courseProgress = (completedLessons / totalLessons) * 100;

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2 space-y-8">
          <div>
            <Badge className="mb-2">{course.category}</Badge>
            <h1 className="text-3xl md:text-4xl font-bold font-headline mb-2">
              {course.title}
            </h1>
            <p className="text-lg text-muted-foreground">
              {course.description}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage
                src={course.instructor.avatarUrl}
                alt={course.instructor.name}
              />
              <AvatarFallback>
                {course.instructor.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{course.instructor.name}</p>
              <p className="text-sm text-muted-foreground">Instructor</p>
            </div>
            <Separator orientation="vertical" className="h-8" />
            <div className="flex items-center gap-2">
              <StarRating rating={course.rating} />
              <span className="text-sm text-muted-foreground">
                {course.rating.toFixed(1)} ({course.reviews.length} reviews)
              </span>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">
                What you'll learn
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {course.longDescription}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Course Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {course.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    {lessonIcons[lesson.type]}
                    <span className="font-medium">{lesson.title}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {lesson.duration} min
                    </span>
                    {lesson.isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground/50" />
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {course.reviews.map((review) => (
                <div key={review.id} className="flex gap-4">
                  <Avatar>
                    <AvatarImage
                      src={review.studentAvatarUrl}
                      alt={review.studentName}
                    />
                    <AvatarFallback>
                      {review.studentName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold">{review.studentName}</p>
                      <StarRating rating={review.rating} size={14} />
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <CardHeader className="p-0">
              <div className="relative h-56 w-full">
                <Image
                  src={course.imageUrl}
                  alt={course.title}
                  fill
                  className="object-cover rounded-t-lg"
                />
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="text-3xl font-bold font-headline text-primary">
                ${course.price}
              </div>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90">
                Buy Now
              </Button>
              <Button size="lg" variant="outline" className="w-full">
                Subscribe for $19/mo
              </Button>
              <Separator />
              <p className="text-sm font-semibold">This course includes:</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2">
                  <PlayCircle className="h-4 w-4" /> {course.lessons.filter(l => l.type === LessonType.Video).length} Video Lessons
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-4 w-4" /> {course.lessons.filter(l => l.type === LessonType.Text).length} Text Lessons
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4" /> Certificate of Completion
                </li>
              </ul>
              {completedLessons > 0 && (
                <div className="pt-4">
                  <Link href={`/courses/${course.id}/certificate`}>
                    <Button variant="secondary" className="w-full">
                      View Your Certificate
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
