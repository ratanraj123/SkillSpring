
import React from 'react';

interface StreakTrackerProps {
  streak: number;
}

const StreakTracker: React.FC<StreakTrackerProps> = ({ streak }) => {
  return (
    <div className="flex flex-col items-center text-center">
        <div className="relative">
            <svg className="w-16 h-16 text-accent" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="none">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0-2.433 2.47.5.5 0 0 1-.95-.316A8.25 8.25 0 0 1 12 3c1.22 0 2.368.44 3.243 1.172.64.512 1.116 1.164 1.458 1.884a.5.5 0 0 1-.868.514 6.75 6.75 0 0 0-.586-1.353Z" />
            </svg>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-bold text-lg">{streak}</span>
        </div>
        <p className="text-sm text-gray-500 mt-1">Day Streak</p>
    </div>
  );
};

export default StreakTracker;
