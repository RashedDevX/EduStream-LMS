
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center text-slate-950 font-black text-xl">E</div>
              <span className="text-2xl font-black text-white uppercase tracking-tighter">EduStream</span>
            </div>
            <p className="text-sm leading-loose italic">
              Cultivating the next generation of global leaders through high-signal curriculum and elite mentorship.
            </p>
          </div>
          
          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-10">Academic Wings</h4>
            <ul className="space-y-6 text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Design Studio</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Engineering Dept</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Business School</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Data Sciences</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-10">Institution</h4>
            <ul className="space-y-6 text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Historical Records</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Charter & Bylaws</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Confidentiality</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Protocol Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-10">Bulletin</h4>
            <p className="text-xs font-medium mb-6">Receive internal updates and seminar invites.</p>
            <div className="flex bg-slate-900 p-2 rounded-2xl border border-slate-800">
              <input type="email" placeholder="Professional Email" className="bg-transparent border-none px-4 py-2 w-full focus:ring-0 text-xs text-white" />
              <button className="bg-yellow-500 text-slate-950 px-6 py-2 rounded-xl font-black text-[10px] uppercase hover:bg-yellow-400 transition-all tracking-widest">Join</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
            &copy; 2024 EduStream International. All protocols reserved.
          </p>
          <div className="px-6 py-2 rounded-full border border-yellow-500/10 bg-yellow-500/5">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-yellow-500 italic">
              Developed by RashedDevX
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
