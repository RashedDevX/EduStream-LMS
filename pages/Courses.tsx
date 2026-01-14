
import React, { useState } from 'react';
import { COURSES, CATEGORIES } from '../constants';

interface CoursesProps {
  onNavigate: (page: string, params?: any) => void;
}

const Courses: React.FC<CoursesProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const [priceRange, setPriceRange] = useState('All');

  const filteredCourses = COURSES.filter(course => {
    const catMatch = filter === 'All' || course.category === filter;
    let priceMatch = true;
    if (priceRange === 'Low') priceMatch = course.price < 60;
    if (priceRange === 'High') priceMatch = course.price >= 60;
    return catMatch && priceMatch;
  });

  return (
    <div className="py-20 bg-[#0f172a] min-h-screen animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
            <span className="text-yellow-500 font-black text-xs uppercase tracking-[0.3em] mb-4 block">Exclusive Curriculum</span>
            <h1 className="text-5xl font-black text-white mb-6 tracking-tight uppercase">Mastery Catalog</h1>
            <p className="text-slate-400 text-lg max-w-xl border-l-2 border-yellow-500 pl-6 italic">Precision-engineered learning experiences for the modern elite professional.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-72 space-y-10">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-8 pb-4 border-b border-slate-800">Categories</h3>
              <div className="flex flex-wrap lg:flex-col gap-3">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`text-left px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border ${filter === cat ? 'bg-yellow-500 text-slate-900 border-yellow-500' : 'bg-slate-900/50 text-slate-400 border-slate-800 hover:border-yellow-500/30'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-8 pb-4 border-b border-slate-800">Price Tier</h3>
              <select 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-5 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-yellow-500/50 appearance-none cursor-pointer"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                <option value="All">All Tiers</option>
                <option value="Low">Essentials (Under $60)</option>
                <option value="High">Premium ($60+)</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {filteredCourses.map(course => (
                <div 
                  key={course.id} 
                  className="bg-slate-900/30 rounded-[2.5rem] overflow-hidden border border-slate-800 hover:border-yellow-500/50 transition-all duration-500 cursor-pointer group"
                  onClick={() => onNavigate('details', { course })}
                >
                  <div className="h-60 overflow-hidden relative">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                    <span className="absolute top-6 right-6 bg-slate-900/90 text-yellow-500 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-yellow-500/20">{course.level}</span>
                  </div>
                  <div className="p-10">
                    <h3 className="text-2xl font-black text-white mb-4 leading-tight group-hover:text-yellow-500 transition-colors uppercase italic">{course.title}</h3>
                    <p className="text-[10px] font-bold text-slate-500 mb-8 uppercase tracking-widest">Instructor: {course.instructor}</p>
                    
                    <div className="flex justify-between items-center pt-8 border-t border-slate-800">
                        <div className="flex flex-col">
                            <span className="text-yellow-500 text-[10px] font-black uppercase mb-1">Tuition</span>
                            <span className="text-3xl font-black text-white tracking-tighter">${course.price}</span>
                        </div>
                        <span className="text-[10px] font-black text-slate-900 px-6 py-2.5 bg-yellow-500 rounded-full uppercase tracking-[0.2em] group-hover:bg-yellow-400 transition-colors">Apply</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filteredCourses.length === 0 && (
                <div className="text-center py-32 bg-slate-900/20 rounded-[3rem] border-2 border-dashed border-slate-800">
                    <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-xs">No programs found within this scope.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
