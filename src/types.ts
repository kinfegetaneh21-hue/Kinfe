export interface Course {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  image: string;
  category: string;
  lessons: number;
}

export interface User {
  name: string;
  email: string;
  role: 'student' | 'admin';
  avatar?: string;
}

export type View = 'landing' | 'dashboard' | 'course-view' | 'admin';
