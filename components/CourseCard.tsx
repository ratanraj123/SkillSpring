
import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const isCompleted = course.progress === 100;
  const isStarted = course.progress > 0 && course.progress < 100;

  let buttonText = 'Start Course';
  let buttonColor = 'bg-primary hover:bg-blue-800';
  if (isCompleted) {
    buttonText = 'Review';
    buttonColor = 'bg-secondary hover:bg-emerald-600';
  } else if (isStarted) {
    buttonText = 'Continue';
    buttonColor = 'bg-primary hover:bg-blue-800';
  }

  return (
    <div className="bg-base-300 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <img className="h-40 w-full object-cover" src={course.imageUrl} alt={course.title} />
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 leading-tight truncate">{course.title}</h3>
        <p className="text-sm text-gray-500 mt-1">by {course.instructor}</p>
        
        <div className="mt-4 flex-grow">
          {isStarted && (
            <>
              <div className="flex justify-between items-center text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-base-200 rounded-full h-2">
                <div className="bg-secondary h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
              </div>
            </>
          )}
          {!isStarted && !isCompleted && (
             <div className="flex items-center text-sm text-gray-500 mt-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                     <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                 <span>{course.duration}</span>
            </div>
          )}
        </div>

        <button className={`w-full mt-6 text-white font-semibold py-2.5 rounded-lg transition-colors duration-300 ${buttonColor}`}>
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
