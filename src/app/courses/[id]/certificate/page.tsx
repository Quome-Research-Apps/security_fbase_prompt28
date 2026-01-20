import { notFound } from 'next/navigation';
import { courses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Award, BookOpen, Download } from 'lucide-react';
import Link from 'next/link';

export default function CertificatePage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);
  const studentName = "Alex Doe"; // Mock student name

  if (!course) {
    notFound();
  }
  
  const completionDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-muted min-h-[calc(100vh-4rem)] py-12 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-4xl mx-auto text-center mb-8">
        <h1 className="text-3xl font-bold font-headline mb-2">Congratulations, {studentName}!</h1>
        <p className="text-muted-foreground">You have successfully completed the course. Here is your certificate.</p>
      </div>

      <div className="w-full max-w-4xl bg-card p-8 md:p-12 shadow-2xl rounded-lg border-4 border-primary/20 relative overflow-hidden">
        <div className="absolute -top-16 -left-16 w-48 h-48 border-8 border-accent/20 rounded-full"></div>
        <div className="absolute -bottom-24 -right-16 w-64 h-64 border-[12px] border-primary/20 rounded-full"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center gap-3">
             <BookOpen className="h-8 w-8 text-primary" />
             <span className="text-2xl font-bold font-headline text-foreground">LearnVerse</span>
          </div>
          
          <h2 className="text-xl font-semibold text-muted-foreground tracking-widest uppercase">
            Certificate of Completion
          </h2>

          <p className="text-lg">This certificate is proudly presented to</p>

          <h3 className="text-5xl font-bold font-headline text-primary -mt-2">
            {studentName}
          </h3>

          <p className="text-lg max-w-2xl">
            for successfully completing the online course
          </p>

          <h4 className="text-3xl font-semibold font-headline">
            &quot;{course.title}&quot;
          </h4>

          <div className="flex items-center justify-center gap-12 pt-6 w-full">
            <div className="text-center">
              <p className="font-semibold">{completionDate}</p>
              <hr className="my-1"/>
              <p className="text-sm text-muted-foreground">Date</p>
            </div>
             <div className="text-center">
               <Award className="h-20 w-20 text-accent mx-auto -mt-4"/>
            </div>
            <div className="text-center">
              <p className="font-semibold">{course.instructor.name}</p>
              <hr className="my-1"/>
              <p className="text-sm text-muted-foreground">Instructor</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex gap-4">
        <Button>
          <Download className="mr-2 h-4 w-4"/>
          Download Certificate
        </Button>
         <Button variant="outline" asChild>
          <Link href={`/courses/${course.id}`}>Back to Course</Link>
        </Button>
      </div>
    </div>
  );
}
