import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { CourseCard } from '@/components/course/CourseCard';
import { courses } from '@/lib/data';

export default function Home() {
  return (
    <div>
      <section className="bg-card">
        <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight mb-4">
            Unlock Your Potential with LearnVerse
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore a universe of knowledge with courses taught by industry
            experts. Start your learning journey today.
          </p>
          <div className="flex justify-center">
            <Button size="lg" asChild>
              <Link href="#courses">Explore Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="courses" className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Featured Courses
            </h2>
            <div className="relative w-full md:max-w-sm">
              <Input
                type="search"
                placeholder="Search for courses..."
                className="pl-10"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
