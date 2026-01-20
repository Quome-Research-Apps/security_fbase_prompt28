import type { Course, Instructor, Review, Lesson } from '@/lib/types';
import { LessonType } from '@/lib/types';

const instructors: Instructor[] = [
  { id: 'inst-1', name: 'Jane Doe', avatarUrl: 'https://picsum.photos/seed/avatar1/40/40' },
  { id: 'inst-2', name: 'John Smith', avatarUrl: 'https://picsum.photos/seed/avatar2/40/40' },
];

const reviews: Review[] = [
  { id: 'rev-1', studentName: 'Alice', studentAvatarUrl: 'https://picsum.photos/seed/avatar3/40/40', rating: 5, comment: 'Amazing course, learned a lot!' },
  { id: 'rev-2', studentName: 'Bob', studentAvatarUrl: 'https://picsum.photos/seed/avatar4/40/40', rating: 4, comment: 'Very informative and well-structured.' },
];

const lessons: Lesson[] = [
    { id: 'l1-1', title: 'Introduction to React', type: LessonType.Video, duration: 15, content: 'https://www.youtube.com/embed/SqcY0GlETPk', isCompleted: true },
    { id: 'l1-2', title: 'Understanding Components', type: LessonType.Text, duration: 20, content: 'Components are the core building blocks of React applications. A component is a self-contained, reusable piece of UI. This lesson will dive deep into function components, class components, props, and state.', isCompleted: true },
    { id: 'l1-3', title: 'State and Lifecycle', type: LessonType.Video, duration: 25, content: 'https://www.youtube.com/embed/SqcY0GlETPk', isCompleted: false },
    { id: 'l1-4', title: 'Handling Events', type: LessonType.Text, duration: 15, content: 'Learn how to handle user interactions and events in React. We will cover onClick, onChange, and other common event handlers.', isCompleted: false },
    { id: 'l1-5', title: 'Quiz 1', type: LessonType.Quiz, duration: 10, content: '{}', isCompleted: false },
];


export const courses: Course[] = [
  {
    id: '1',
    title: 'The Ultimate React Course 2024',
    description: 'Master React from beginner to advanced with this comprehensive course.',
    longDescription: 'This course covers everything you need to know to become a React expert. From the fundamentals of JSX and components to advanced topics like hooks, context, and performance optimization. Includes hands-on projects to solidify your learning.',
    imageUrl: 'https://picsum.photos/seed/course1/600/400',
    instructor: instructors[0],
    price: 49.99,
    rating: 4.8,
    reviews: reviews,
    lessons: lessons,
    category: 'Web Development',
  },
  {
    id: '2',
    title: 'Modern UI/UX Design with Figma',
    description: 'Learn to design beautiful and intuitive user interfaces with Figma.',
    longDescription: 'Go from zero to hero in UI/UX design. This course teaches you the principles of good design and how to apply them using Figma, the industry-standard design tool. You will create a complete app design from scratch.',
    imageUrl: 'https://picsum.photos/seed/course2/600/400',
    instructor: instructors[1],
    price: 79.99,
    rating: 4.9,
    reviews: reviews,
    lessons: lessons,
    category: 'Design',
  },
  {
    id: '3',
    title: 'Data Science & Machine Learning Bootcamp',
    description: 'A complete guide to data science, machine learning, and Python.',
    longDescription: 'This bootcamp is your one-stop-shop for becoming a data scientist. We will cover Python programming, data analysis with Pandas, data visualization with Matplotlib, and machine learning algorithms with Scikit-learn.',
    imageUrl: 'https://picsum.photos/seed/course3/600/400',
    instructor: instructors[0],
    price: 99.99,
    rating: 4.7,
    reviews: reviews,
    lessons: lessons,
    category: 'Data Science',
  },
  {
    id: '4',
    title: 'Digital Marketing Masterclass',
    description: 'Learn SEO, social media marketing, and content strategy.',
    longDescription: 'Grow any business with the latest digital marketing strategies. This masterclass covers SEO, SEM, social media marketing, email marketing, and content marketing. Taught by a seasoned marketing professional.',
    imageUrl: 'https://picsum.photos/seed/course4/600/400',
    instructor: instructors[1],
    price: 69.99,
    rating: 4.6,
    reviews: reviews,
    lessons: lessons,
    category: 'Marketing',
  },
];
