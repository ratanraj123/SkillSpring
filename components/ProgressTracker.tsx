
import React from 'react';
import { UserProgress } from '../types';
import StreakTracker from './StreakTracker';

interface ProgressTrackerProps {
  progress: UserProgress;
}

const ProgressInfoCard: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="text-center">
        <p className="text-2xl md:text-3xl font-bold text-primary">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
    </div>
);


const ProgressTracker: React.FC<ProgressTrackerProps> = ({ progress }) => {
  const circumference = 2 * Math.PI * 55; // 2 * pi * r
  const offset = circumference - (progress.overallCompletion / 100) * circumference;

  return (
    <div className="bg-base-300 rounded-2xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center gap-6">
        <div className="relative w-32 h-32 md:w-36 md:h-36">
          <svg className="w-full h-full" viewBox="0 0 120 120">
            <circle
              className="text-base-200"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="55"
              cx="60"
              cy="60"
            />
            <circle
              className="text-secondary"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="55"
              cx="60"
              cy="60"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800">{progress.overallCompletion}%</span>
            <span className="text-sm text-gray-500">Done</span>
          </div>
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Your Progress</h2>
          <p className="text-gray-600 mt-1">Keep up the great work!</p>
        </div>
      </div>

      <div className="w-full md:w-auto flex justify-around md:justify-end items-center gap-6 md:gap-10">
        <ProgressInfoCard value={progress.coursesInProgress} label="In Progress" />
        <ProgressInfoCard value={progress.coursesCompleted} label="Completed" />
        <StreakTracker streak={progress.learningStreak} />
      </div>
    </div>
  );
};

export default ProgressTracker;
