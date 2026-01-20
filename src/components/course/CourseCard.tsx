import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StarRating } from './StarRating';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`} className="group">
      <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={course.imageUrl}
              alt={course.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint="course thumbnail"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <Badge variant="secondary" className="mb-2">
            {course.category}
          </Badge>
          <CardTitle className="text-lg font-headline mb-2 leading-tight">
            {course.title}
          </CardTitle>
          <CardDescription className="text-sm line-clamp-2">
            {course.description}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-4 flex flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={course.instructor.avatarUrl}
                alt={course.instructor.name}
                data-ai-hint="instructor avatar"
              />
              <AvatarFallback>
                {course.instructor.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">
              {course.instructor.name}
            </span>
          </div>
          <div className="flex justify-between items-center w-full">
            <div className="flex items-center gap-1">
              <StarRating rating={course.rating} size={16} />
              <span className="text-sm text-muted-foreground ml-1">
                ({course.reviews.length})
              </span>
            </div>
            <span className="text-lg font-bold text-primary">
              ${course.price}
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
