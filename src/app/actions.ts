'use server';

import { summarizeLessonContent } from '@/ai/flows/lesson-content-summarization';
import { z } from 'zod';

const summarizeSchema = z.object({
  lessonContent: z.string().min(1, { message: 'Lesson content cannot be empty.' }),
});

type State = {
  summary?: string;
  error?: string;
};

export async function getLessonSummary(formData: FormData): Promise<State> {
  try {
    const validatedData = summarizeSchema.parse({
      lessonContent: formData.get('lessonContent'),
    });
    
    const result = await summarizeLessonContent(validatedData);
    
    if (result.summary) {
        return { summary: result.summary };
    }
    
    return { error: 'Failed to generate summary.' };

  } catch (error) {
    console.error(error);
    if (error instanceof z.ZodError) {
      return { error: 'Invalid input: ' + error.errors.map(e => e.message).join(', ') };
    }
    return { error: 'An unexpected error occurred while generating the summary. Please try again later.' };
  }
}
