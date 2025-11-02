
export interface Course {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  imageUrl: string;
  progress: number; // Percentage 0-100
  category: 'In Progress' | 'Recommended' | 'Completed';
}

export interface UserProgress {
  overallCompletion: number; // Percentage 0-100
  learningStreak: number; // in days
  coursesCompleted: number;
  coursesInProgress: number;
}
