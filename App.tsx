
import React, { useState } from 'react';
import Header from './components/Header';
import ProgressTracker from './components/ProgressTracker';
import CourseList from './components/CourseList';
import { Course, UserProgress } from './types';

// Mock Data
const initialUserProgress: UserProgress = {
  overallCompletion: 45,
  learningStreak: 12,
  coursesCompleted: 3,
  coursesInProgress: 4,
};

const allCourses: Course[] = [
  { id: '1', title: 'Advanced TypeScript', instructor: 'Jane Doe', duration: '5h 30m', imageUrl: 'https://picsum.photos/seed/ts/600/400', progress: 75, category: 'In Progress' },
  { id: '2', title: 'React Performance Optimization', instructor: 'John Smith', duration: '8h 15m', imageUrl: 'https://picsum.photos/seed/react/600/400', progress: 30, category: 'In Progress' },
  { id: '3', title: 'UI/UX Design Fundamentals', instructor: 'Alice Johnson', duration: '12h', imageUrl: 'https://picsum.photos/seed/uiux/600/400', progress: 95, category: 'In Progress' },
  { id: '4', title: 'Data Structures & Algorithms', instructor: 'Bob Williams', duration: '20h', imageUrl: 'https://picsum.photos/seed/dsa/600/400', progress: 10, category: 'In Progress' },
  { id: '5', title: 'Introduction to Gemini API', instructor: 'Eva Brown', duration: '6h', imageUrl: 'https://picsum.photos/seed/gemini/600/400', progress: 0, category: 'Recommended' },
  { id: '6', title: 'Mastering Tailwind CSS', instructor: 'Chris Green', duration: '4h', imageUrl: 'https://picsum.photos/seed/tailwind/600/400', progress: 100, category: 'Completed' },
  { id: '7', title: 'Serverless Functions', instructor: 'Jane Doe', duration: '7h 45m', imageUrl: 'https://picsum.photos/seed/serverless/600/400', progress: 0, category: 'Recommended' },
  { id: '8', title: 'Web Accessibility Standards', instructor: 'John Smith', duration: '3h 30m', imageUrl: 'https://picsum.photos/seed/a11y/600/400', progress: 100, category: 'Completed' },
  { id: '9', title: 'State Management with Zustand', instructor: 'Alice Johnson', duration: '4h', imageUrl: 'https://picsum.photos/seed/zustand/600/400', progress: 0, category: 'Recommended' },
];


const App: React.FC = () => {
  const [userProgress] = useState<UserProgress>(initialUserProgress);
  const [courses] = useState<Course[]>(allCourses);

  const inProgressCourses = courses.filter(c => c.category === 'In Progress');
  const recommendedCourses = courses.filter(c => c.category === 'Recommended');

  return (
    <div className="bg-base-100 min-h-screen font-sans text-gray-800">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProgressTracker progress={userProgress} />
        <div className="mt-12">
          <CourseList title="Continue Learning" courses={inProgressCourses} />
        </div>
        <div className="mt-12">
          <CourseList title="Recommended For You" courses={recommendedCourses} />
        </div>
      </main>
    </div>
  );
};

export default App;
