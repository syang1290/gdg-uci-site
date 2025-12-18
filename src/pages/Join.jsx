import React from 'react';
import { Mail, MessageSquare, Instagram, ExternalLink, CheckCircle2, Sparkles, Send } from 'lucide-react';

const Join = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      <section className="relative py-16 px-6 overflow-hidden bg-slate-50/50 border-b border-slate-100">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-80 h-80 bg-indigo-100/40 blur-[90px] rounded-full -z-10 animate-drift" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-80 h-80 bg-pink-100/30 blur-[90px] rounded-full -z-10 animate-drift-slow" />
        
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles size={13} className="text-blue-500" /> Community Portal
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tight text-slate-900 leading-tight">
            Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-green-500 via-yellow-500 to-red-500 animate-shimmer">Community</span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Be the first to know about workshops, hackathons, and exclusive career opportunities at UCI.
          </p>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7">
            <div className="relative group p-1 bg-gradient-to-br from-slate-200 to-transparent rounded-[40px]">
              <div className="relative bg-white p-8 md:p-12 rounded-[38px] shadow-sm group-hover:shadow-2xl group-hover:shadow-blue-100 transition-all duration-500">
                <h2 className="text-3xl font-black text-slate-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-green-50 rounded-xl">
                    <CheckCircle2 className="text-green-500" size={28} />
                  </div>
                  Official Member
                </h2>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed">
                  Register via the Google Developers portal to earn official badges, 
                  access member-only resources, and receive event certificates.
                </p>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                      <input 
                        type="text" 
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-medium" 
                        placeholder="Peter Anteater" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">UCI Email</label>
                      <input 
                        type="email" 
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-medium" 
                        placeholder="peter@uci.edu" 
                      />
                    </div>
                  </div>
                  
                  <button className="group/btn w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 hover:shadow-blue-200 flex items-center justify-center gap-3">
                    CREATE PROFILE
                    <Send size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-2 ml-2">Quick Links</h3>
            
            <JoinCard 
              icon={<MessageSquare className="text-indigo-500" />}
              title="Join our Discord"
              desc="Chat with 500+ UCI developers in real-time."
              link="#"
              hoverClass="hover:border-indigo-200 hover:bg-indigo-50/30"
            />
            <JoinCard 
              icon={<Instagram className="text-pink-500" />}
              title="Follow Instagram"
              desc="Daily updates, reminders, and event recaps."
              link="#"
              hoverClass="hover:border-pink-200 hover:bg-pink-50/30"
            />
            <JoinCard 
              icon={<Mail className="text-blue-500" />}
              title="Weekly Newsletter"
              desc="The TL;DR of tech at UCI, delivered every Monday."
              link="#"
              hoverClass="hover:border-blue-200 hover:bg-blue-50/30"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

function JoinCard({ icon, title, desc, link, hoverClass }) {
  return (
    <a href={link} className={`block p-6 bg-white rounded-[28px] border border-slate-100 transition-all duration-300 hover:shadow-xl hover:shadow-slate-100 ${hoverClass} group`}>
      <div className="flex items-center gap-5">
        <div className="p-4 bg-slate-50 rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm bg-white">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-900 tracking-tight">{title}</h3>
            <ExternalLink size={16} className="text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />
          </div>
          <p className="text-sm text-slate-500 font-medium mt-0.5 leading-snug">{desc}</p>
        </div>
      </div>
    </a>
  );
}

export default Join;