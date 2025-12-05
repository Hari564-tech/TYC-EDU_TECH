import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Courses } from './components/Courses';
import { AILab } from './components/AILab';
import { AIChat } from './components/AIChat';
import { Materials } from './components/Materials';
import { Opportunities } from './components/Opportunities';
import { Freelancing } from './components/Freelancing';
import { Webinars } from './components/Webinars';
import { ResumeBuilder } from './components/ResumeBuilder';
import { AppSection } from './types';

function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);

  const renderSection = () => {
    switch(currentSection) {
      case AppSection.COURSES:
        return <Courses />;
      case AppSection.MATERIALS:
        return <Materials />;
      case AppSection.JOBS:
        return <Opportunities />;
      case AppSection.FREELANCE:
        return <Freelancing />;
      case AppSection.WEBINARS:
        return <Webinars />;
      case AppSection.RESUME:
        return <ResumeBuilder />;
      case AppSection.AI_LAB:
        return <AILab />;
      case AppSection.HOME:
      default:
        return (
          <>
            <Hero setSection={setCurrentSection} />
            <section className="py-20 px-6 bg-white text-center">
              <h2 className="text-3xl font-bold text-slate-900 mb-12">One Platform. Endless Possibilities.</h2>
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div onClick={() => setCurrentSection(AppSection.COURSES)} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all cursor-pointer group">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Learn Skills</h3>
                    <p className="text-slate-500 text-sm">Join live classes or watch recorded sessions at your own pace.</p>
                 </div>
                 <div onClick={() => setCurrentSection(AppSection.JOBS)} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all cursor-pointer group">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Get Hired</h3>
                    <p className="text-slate-500 text-sm">Apply for top internships and full-time roles directly.</p>
                 </div>
                 <div onClick={() => setCurrentSection(AppSection.FREELANCE)} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all cursor-pointer group">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Start Earning</h3>
                    <p className="text-slate-500 text-sm">Take up freelance projects and earn while you study.</p>
                 </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-accent selection:text-white">
      <Navbar currentSection={currentSection} setSection={setCurrentSection} />
      
      <main>
        {renderSection()}
      </main>

      <AIChat />

      <footer className="bg-primary text-slate-300 py-16 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center space-x-2 mb-6">
                {/* Footer Logo */}
                <img 
                  src="https://placehold.co/120x40/0f172a/ffffff?text=TYC+Logo" 
                  alt="TYC Logo" 
                  className="h-10 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                />
             </div>
             <p className="text-sm text-slate-400 mb-6 leading-relaxed">
               Where Passion Meets Innovation. Your gateway to excellence in tech education and career growth.
             </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-wider">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => setCurrentSection(AppSection.COURSES)} className="hover:text-accent transition-colors">Courses</button></li>
              <li><button onClick={() => setCurrentSection(AppSection.JOBS)} className="hover:text-accent transition-colors">Jobs</button></li>
              <li><button onClick={() => setCurrentSection(AppSection.FREELANCE)} className="hover:text-accent transition-colors">Freelance</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-wider">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => setCurrentSection(AppSection.MATERIALS)} className="hover:text-accent transition-colors">Study Materials</button></li>
              <li><button onClick={() => setCurrentSection(AppSection.RESUME)} className="hover:text-accent transition-colors">Resume Builder</button></li>
              <li><button onClick={() => setCurrentSection(AppSection.WEBINARS)} className="hover:text-accent transition-colors">Webinars</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-wider">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center"><span className="text-slate-500 mr-2">Email:</span> hello@tycedu.com</li>
              <li className="flex items-center"><span className="text-slate-500 mr-2">Phone:</span> +91 98765 43210</li>
            </ul>
            <div className="flex space-x-4 mt-6">
               <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-white">
                  <span className="text-xs font-bold">in</span>
               </div>
               <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-white">
                  <span className="text-xs font-bold">X</span>
               </div>
               <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-white">
                  <span className="text-xs font-bold">Ig</span>
               </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; 2026 TYC Edutech. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <button className="hover:text-white">Privacy Policy</button>
             <button className="hover:text-white">Terms of Service</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;