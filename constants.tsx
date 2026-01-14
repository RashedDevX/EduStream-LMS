
import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced Web Development with React',
    instructor: 'John Smith',
    category: 'Development',
    price: 89.99,
    level: 'Advanced',
    rating: 4.8,
    students: 1250,
    image: 'https://picsum.photos/seed/dev1/800/600',
    description: 'Master the art of building scalable web applications using React and modern ecosystem tools.',
    curriculum: ['Introduction to React Hooks', 'State Management with Redux', 'Server-side Rendering', 'Testing Strategies']
  },
  {
    id: '2',
    title: 'Digital Marketing Excellence',
    instructor: 'Sarah Jenkins',
    category: 'Marketing',
    price: 49.99,
    level: 'Beginner',
    rating: 4.6,
    students: 3400,
    image: 'https://picsum.photos/seed/mkt1/800/600',
    description: 'Learn SEO, SEM, and social media marketing from scratch to grow your business online.',
    curriculum: ['SEO Fundamentals', 'Google Ads Masterclass', 'Social Media Algorithms', 'Content Strategy']
  },
  {
    id: '3',
    title: 'UI/UX Design Masterclass',
    instructor: 'Alex Rivera',
    category: 'Design',
    price: 75.00,
    level: 'Intermediate',
    rating: 4.9,
    students: 890,
    image: 'https://picsum.photos/seed/design1/800/600',
    description: 'A comprehensive guide to modern user interface design and user experience research.',
    curriculum: ['Design Principles', 'Figma Basics', 'Prototyping', 'User Testing & Iteration']
  },
  {
    id: '4',
    title: 'Data Science & Machine Learning',
    instructor: 'Dr. Michael Chen',
    category: 'Data Science',
    price: 120.00,
    level: 'Advanced',
    rating: 4.7,
    students: 2100,
    image: 'https://picsum.photos/seed/ds1/800/600',
    description: 'Analyze complex data sets and build predictive models using Python and Scikit-Learn.',
    curriculum: ['Python for Data Science', 'Statistical Analysis', 'Regression Models', 'Neural Networks']
  }
];

export const CATEGORIES = ['All', 'Development', 'Design', 'Marketing', 'Data Science', 'Business'];
