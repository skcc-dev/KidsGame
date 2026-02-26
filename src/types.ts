export enum Category {
  PUZZLES = 'puzzles',
  MATH = 'math',
  STORIES = 'stories',
  SCIENCE = 'science',
  CREATIVE = 'creative'
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  image: string;
  videoUrl?: string;
  date: string;
  readTime: string;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  url: string;
}

export interface Puzzle {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  type: 'multiple-choice' | 'matching';
}

export interface UserState {
  points: number;
  badges: string[];
  completedPuzzles: string[];
}
