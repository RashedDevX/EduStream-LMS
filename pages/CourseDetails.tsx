
import React, { useState } from 'react';
import { Course, User } from '../types';
import { db } from '../services/db';

interface CourseDetailsProps {
  course: Course;
  user: User | null;
  onNavigate: (page: string) => void;
}

const CourseDetails: React.FC<CourseDetailsProps> = ({ course, user, onNavigate }) => {
  const [loading, setLoading] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = async () => {
    if (!user) {
      onNavigate('login');
      return;
    }
    setLoading(true);
    await db.enroll(user.id, course.id);
    setTimeout(() => {
        setLoading(false);
        setEnrolled(true);
    }, 1000);
  };

  return (
    <div className="bg-white min-h-screen pb-20 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <span className="inline-block bg-indigo-600 px-3 py-1 rounded text-sm font-bold mb-4">{course.category}</span>
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">{course.title}</h1>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">{course.description}</p>
                    <div className="flex flex-wrap gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="text-slate-500 italic">Instructor:</span> 
                            <span className="font-bold">{course.instructor}</span>
                        </div>
                        <div className="flex items-center gap-2 text-amber-400">
                            <span className="font-bold">★ {course.rating}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-slate-500 italic">Level:</span> 
                            <span className="font-bold">{course.level}</span>
                        </div>
                    </div>
                </div>
                <div className="hidden lg:block relative">
                    <img src={course.image} className="rounded-2xl shadow-2xl border-4 border-slate-800" alt={course.title} />
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">1</span>
                What you will learn
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.curriculum.map((item, idx) => (
                    <div key={idx} className="flex gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <svg className="w-5 h-5 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        <span className="text-slate-700 text-sm font-medium">{item}</span>
                    </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">2</span>
                About the instructor
              </h2>
              <div className="flex items-start gap-6 bg-white border border-slate-200 p-8 rounded-2xl">
                <img src={`https://picsum.photos/seed/${course.instructor}/150/150`} className="w-24 h-24 rounded-xl object-cover" alt={course.instructor} />
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{course.instructor}</h4>
                  <p className="text-slate-600 leading-relaxed text-sm">Senior {course.category} Professional with over 10 years of experience in the industry. Highly passionate about teaching and mentoring students to achieve their full potential.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8">
                    <div className="text-4xl font-extrabold text-slate-900 mb-6">${course.price}</div>
                    <button 
                        disabled={loading || enrolled}
                        onClick={handleEnroll}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg ${
                            enrolled 
                            ? 'bg-green-100 text-green-600 cursor-default' 
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
                        }`}
                    >
                        {loading ? 'Processing...' : enrolled ? 'Already Enrolled' : 'Enroll Now'}
                    </button>
                    
                    <div className="mt-8 space-y-4">
                        <p className="text-sm font-bold text-slate-900">This course includes:</p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-slate-600">
                                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                Full lifetime access
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-600">
                                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                                Access on mobile and TV
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-600">
                                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                Certificate of completion
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="bg-slate-50 p-6 border-t border-slate-100 text-center">
                    <p className="text-xs text-slate-400">30-Day Money-Back Guarantee</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
