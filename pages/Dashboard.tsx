
import React, { useEffect, useState } from 'react';
import { User, Enrollment, Course } from '../types';
import { db } from '../services/db';
import { COURSES } from '../constants';

interface DashboardProps {
  user: User;
  onNavigate: (page: string, params?: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const [enrollments, setEnrollments] = useState<(Enrollment & { course: Course })[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await db.getStudentEnrollments(user.id);
      const enriched = data.map(e => ({
        ...e,
        course: COURSES.find(c => c.id === e.courseId)!
      }));
      setEnrollments(enriched);
    };
    fetchData();
  }, [user.id]);

  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user.name}! 👋</h1>
                <p className="text-slate-600 mt-1">Ready to continue your learning journey today?</p>
            </div>
            <div className="bg-white p-2 rounded-xl border border-slate-200 flex items-center gap-4">
                <img src={`https://picsum.photos/seed/${user.email}/60/60`} className="w-12 h-12 rounded-lg" alt="Avatar" />
                <div className="pr-4">
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-xs text-indigo-600 font-semibold uppercase">{user.role}</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Stats */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium">Courses Completed</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">0</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium">Enrolled Courses</p>
                    <p className="text-3xl font-bold text-indigo-600 mt-1">{enrollments.length}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium">Study Hours</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">12.5</p>
                </div>
            </div>

            {/* My Courses */}
            <div className="lg:col-span-3">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Continue Learning</h3>
                {enrollments.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {enrollments.map(e => (
                            <div key={e.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row gap-4 hover:border-indigo-200 transition-colors">
                                <img src={e.course.image} className="w-full sm:w-32 h-32 rounded-xl object-cover" alt={e.course.title} />
                                <div className="flex-1 py-1 flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-bold text-slate-900 leading-tight mb-2">{e.course.title}</h4>
                                        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
                                            <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${e.progress}%` }}></div>
                                        </div>
                                        <p className="text-xs text-slate-500">{e.progress}% complete</p>
                                    </div>
                                    <button 
                                        onClick={() => onNavigate('details', { course: e.course })}
                                        className="mt-4 sm:mt-0 text-sm font-bold text-indigo-600 hover:text-indigo-700"
                                    >
                                        Go to Course &rarr;
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                        <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                        </div>
                        <p className="text-slate-500 font-medium">You aren't enrolled in any courses yet.</p>
                        <button 
                            onClick={() => onNavigate('courses')}
                            className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700"
                        >
                            Browse Courses
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
