import React from 'react';
import { BookOpen, Github, ExternalLink, PlayCircle, FileText, Sparkles, ArrowRight } from 'lucide-react';

const Resources = () => {
  const resourceCategories = [
    {
      category: "Development Tools",
      items: [
        { title: "React + Vite Documentation", type: "Docs", link: "https://vite.dev", icon: <BookOpen size={20} /> },
        { title: "GDG UCI Starter Template", type: "GitHub", link: "#", icon: <Github size={20} /> }
      ]
    },
    {
      category: "Workshop Materials",
      items: [
        { title: "Intro to Firebase Slides", type: "Slides", link: "#", icon: <FileText size={20} /> },
        { title: "Flutter UI Challenge Code", type: "GitHub", link: "#", icon: <Github size={20} /> },
        { title: "Machine Learning with TF", type: "Video", link: "#", icon: <PlayCircle size={20} /> }
      ]
    }
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <section className="relative py-16 px-6 overflow-hidden bg-slate-50/50 border-b border-slate-100">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-80 h-80 bg-blue-100/30 blur-[90px] rounded-full -z-10 animate-drift" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-80 h-80 bg-green-100/30 blur-[90px] rounded-full -z-10 animate-drift-slow" />
        
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles size={13} className="text-emerald-500" /> Knowledge Base
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tight text-slate-900 leading-tight">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-green-500 via-yellow-500 to-red-500 animate-shimmer">Resources</span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
            Everything you need to keep building. Access our workshop slides, source code, and curated learning paths.
          </p>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-20">
          {resourceCategories.map((cat, idx) => (
            <div key={idx} className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic italic">
                  {cat.category}
                </h2>
                <div className="h-[1px] flex-grow bg-slate-100"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.items.map((item, i) => (
                  <a 
                    key={i} 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-between p-6 bg-white rounded-[24px] border border-slate-100 hover:border-blue-200 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-100/50 hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-5">
                      <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-6 transition-all duration-300 shadow-sm">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.type}</span>
                      </div>
                    </div>
                    <div className="p-2 rounded-full opacity-0 group-hover:opacity-100 bg-blue-50 text-blue-600 transition-all duration-300">
                      <ExternalLink size={16} />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-6xl mx-auto relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[40px] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
          
          <div className="relative p-10 md:p-16 bg-slate-900 rounded-[40px] text-white overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-xl text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-black mb-4 leading-tight">Ready to master <br/><span className="text-blue-400">Google Cloud?</span></h3>
                <p className="text-slate-400 text-lg font-medium">
                  We've curated a 4-week roadmap for students to get Cloud Certified. 
                  Start your journey with free credits today.
                </p>
              </div>
              <button className="flex items-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-2xl font-black hover:bg-blue-400 hover:text-white transition-all shadow-xl active:scale-95">
                START THE ROADMAP
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;