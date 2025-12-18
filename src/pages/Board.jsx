import React from 'react';
import { Github, Linkedin, Mail, Sparkles, ArrowUpRight } from 'lucide-react';

const Board = () => {
  const team = [
    {
      name: "Amir Aunyasopon",
      role: "President",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Peter",
      linkedin: "#",
      github: "#"
    },
    {
      name: "Anjena Raja",
      role: "Vice President",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michelle",
      linkedin: "#",
      github: "#"
    },
    {
      name: "Steve Yang",
      role: "Tech Lead",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin",
      linkedin: "#",
      github: "#"
    },
    {
      name: "Petr the Anteater",
      role: "Marketing Lead",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      linkedin: "#",
      github: "#"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <section className="relative py-16 px-6 overflow-hidden bg-slate-50/50 border-b border-slate-100">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-80 h-80 bg-red-100/30 blur-[90px] rounded-full -z-10 animate-drift" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-80 h-80 bg-yellow-100/30 blur-[90px] rounded-full -z-10 animate-drift-slow" />
        
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles size={13} className="text-blue-500" /> Executive Board 2025-26
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tight text-slate-900 leading-tight">
            Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-green-500 via-yellow-500 to-red-500 animate-shimmer">Team</span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
            The student team working behind the scenes to build the developer community at UCI.
          </p>
        </div>
      </section>

      <section className="py-24 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member, index) => (
              <div 
                key={index} 
                className="group relative bg-white p-8 rounded-[40px] border border-slate-100 hover:border-blue-100 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100/50 hover:-translate-y-2 text-center"
              >
                <div className="relative mb-8 inline-block">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-green-300 blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-full" />
                  <div className="relative w-36 h-36 rounded-3xl bg-slate-50 p-2 overflow-hidden ring-1 ring-slate-100 group-hover:ring-blue-200 transition-all duration-500">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {member.name}
                </h3>
                <p className="text-slate-500 font-semibold mb-6 text-sm uppercase tracking-wide">
                  {member.role}
                </p>

                <div className="flex justify-center gap-3">
                  <SocialButton href={member.linkedin} icon={<Linkedin size={18} />} />
                  <SocialButton href={member.github} icon={<Github size={18} />} />
                  <SocialButton href="#" icon={<Mail size={18} />} />
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-50 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 uppercase tracking-tighter">
                    Full Profile <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const SocialButton = ({ href, icon }) => (
  <a 
    href={href} 
    className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-200 transition-all duration-300"
  >
    {icon}
  </a>
);

export default Board;