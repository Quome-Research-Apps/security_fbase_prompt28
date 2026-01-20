export interface Instructor {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Review {
  id: string;
  studentName: string;
  studentAvatarUrl: string;
  rating: number;
  comment: string;
}

export enum LessonType {
  Video = 'video',
  Text = 'text',
  Quiz = 'quiz',
}

export interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  duration: number; // in minutes
  content: string; // URL for video, markdown for text, or JSON for quiz
  isCompleted?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  instructor: Instructor;
  price: number;
  rating: number;
  reviews: Review[];
  lessons: Lesson[];
  category: string;
}
