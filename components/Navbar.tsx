
import React from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  user: any;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, user, onLogout }) => {
  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="relative w-11 h-11 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center text-slate-900 font-black text-2xl shadow-lg shadow-yellow-500/20 group-hover:rotate-6 transition-transform">
              E
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-slate-900"></div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-white uppercase">
                EduStream
              </span>
              <span className="text-[10px] font-bold text-yellow-500 tracking-[0.2em] uppercase">
                Premium Learning
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            {['home', 'courses', 'contact'].map((page) => (
              <button 
                key={page}
                onClick={() => onNavigate(page)}
                className={`${currentPage === page ? 'text-yellow-500' : 'text-slate-300'} hover:text-yellow-400 font-semibold text-sm uppercase tracking-wider transition-colors relative group`}
              >
                {page}
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform ${currentPage === page ? 'scale-x-100' : ''}`}></span>
              </button>
            ))}
            
            {user ? (
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => onNavigate('dashboard')}
                  className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-5 py-2 rounded-full text-sm font-bold hover:bg-yellow-500 hover:text-slate-900 transition-all"
                >
                  DASHBOARD
                </button>
                <button 
                  onClick={onLogout}
                  className="text-slate-400 hover:text-red-400 text-sm font-bold uppercase"
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <button 
                onClick={() => onNavigate('login')}
                className="bg-yellow-500 text-slate-900 px-8 py-2.5 rounded-full font-bold text-sm hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/20 hover:-translate-y-0.5"
              >
                JOIN NOW
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
