
import React from 'react';
import { COURSES } from '../constants';
import { Course } from '../types';

interface HomeProps {
  onNavigate: (page: string, params?: any) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const featured = COURSES.slice(0, 3);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative bg-[#0f172a] pt-28 pb-40 overflow-hidden">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-full pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-yellow-500/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[0%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-block py-2 px-4 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold uppercase tracking-widest mb-8">
              Excellence in Online Education
            </span>
            <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
              Master Your Future with <br/><span className="text-yellow-500">Royal Quality</span> Learning
            </h1>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto">
              Access world-class curriculum curated for professionals who refuse to settle for anything less than the best.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
              <button 
                onClick={() => onNavigate('courses')}
                className="bg-yellow-500 text-slate-900 px-10 py-5 rounded-2xl font-extrabold text-lg hover:bg-yellow-400 transition-all shadow-2xl shadow-yellow-500/30 hover:-translate-y-1"
              >
                Browse Our Catalog
              </button>
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="What do you want to learn?" 
                  className="w-full sm:w-96 px-8 py-5 rounded-2xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all backdrop-blur-sm"
                />
              </div>
            </div>

            <div className="pt-12 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-center gap-12 text-slate-500">
                <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-white italic">50k+</span>
                    <span className="text-xs font-bold uppercase tracking-widest">Active Learners</span>
                </div>
                <div className="h-8 w-px bg-slate-800 hidden md:block"></div>
                <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-white italic">4.9/5</span>
                    <div className="flex text-yellow-500 gap-0.5">
                        {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-32 bg-[#0b1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-extrabold text-white mb-4">Elite Programs</h2>
              <p className="text-slate-400">Exclusively designed paths that combine theoretical depth with practical mastery.</p>
            </div>
            <button 
                onClick={() => onNavigate('courses')}
                className="group flex items-center gap-3 text-yellow-500 font-black uppercase tracking-widest text-sm"
            >
              Explore Full Catalog
              <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-slate-900 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featured.map((course) => (
              <div 
                key={course.id} 
                className="bg-slate-900/40 rounded-3xl overflow-hidden border border-slate-800 hover:border-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500 group cursor-pointer"
                onClick={() => onNavigate('details', { course })}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute top-6 left-6 bg-yellow-500 text-slate-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {course.category}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-widest italic">{course.instructor}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-yellow-500 transition-colors line-clamp-2 leading-snug">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                    <div>
                        <span className="text-slate-500 text-[10px] font-bold block uppercase mb-1">Tuition Fee</span>
                        <span className="text-3xl font-black text-white">${course.price}</span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-slate-900 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#0f172a] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h2 className="text-4xl font-extrabold text-center text-white mb-20 uppercase tracking-widest italic">Success Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {[
                    { name: "Emma Watson", role: "Sr. Software Engineer", text: "EduStream isn't just a platform; it's a transformative career partner. The quality is unmatched." },
                    { name: "Liam Neeson", role: "Creative Director", text: "The curriculum depth and instructor caliber remind me of high-end Ivy League seminars." },
                    { name: "Jessica Alba", role: "Marketing VP", text: "Finally an LMS that values my time with high-signal content and professional UX." }
                ].map((t, idx) => (
                    <div key={idx} className="p-10 rounded-3xl bg-slate-800/20 border border-slate-800 backdrop-blur-sm relative hover:-translate-y-2 transition-transform">
                        <div className="text-yellow-500 mb-6 flex gap-1">
                            {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                        </div>
                        <p className="text-slate-300 text-lg leading-relaxed mb-8 italic">"{t.text}"</p>
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full p-1 bg-yellow-500/20 border border-yellow-500/30">
                                <img src={`https://picsum.photos/seed/${idx + 88}/60/60`} className="w-full h-full rounded-full object-cover" alt={t.name} />
                            </div>
                            <div>
                                <h4 className="font-bold text-white text-base">{t.name}</h4>
                                <p className="text-xs text-yellow-500 font-bold uppercase tracking-wider">{t.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
