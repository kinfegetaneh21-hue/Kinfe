import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Calculus I: Limits & Derivatives',
    instructor: 'Dr. Abebe Kebede',
    progress: 65,
    image: 'https://picsum.photos/seed/math/800/600',
    category: 'Mathematics',
    lessons: 24
  },
  {
    id: '2',
    title: 'General Physics: Mechanics',
    instructor: 'Prof. Sarah Tadesse',
    progress: 30,
    image: 'https://picsum.photos/seed/physics/800/600',
    category: 'Physics',
    lessons: 18
  },
  {
    id: '3',
    title: 'Circuit Analysis Fundamentals',
    instructor: 'Eng. Michael Belay',
    progress: 0,
    image: 'https://picsum.photos/seed/circuits/800/600',
    category: 'Engineering',
    lessons: 32
  },
  {
    id: '4',
    title: 'Differential Equations',
    instructor: 'Dr. Abebe Kebede',
    progress: 85,
    image: 'https://picsum.photos/seed/diff/800/600',
    category: 'Mathematics',
    lessons: 20
  }
];
