import React from 'react';
import { Globe, Shield, Zap, Target, Sparkles, Users } from 'lucide-react';
import gdgPhoto from '../assets/gdg1.png';

const About = () => {
  return (
    <div className="w-full bg-white">
      <section className="relative py-16 px-6 overflow-hidden bg-slate-50/50 border-b border-slate-100">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-80 h-80 bg-blue-100/40 blur-[90px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles size={13} className="text-blue-500" /> Since 2025
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tight text-slate-900 leading-tight">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-green-500 via-yellow-500 to-red-600 animate-shimmer">
              GDG @ UCI
            </span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
            We are a community of student developers passionate about Google technologies 
            and building software that makes a real-world impact.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Mission</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Google Developer Groups (GDG) are for students from all undergraduate or 
                graduate programs with an interest in growing as a developer. By joining GDG @ UCI, 
                students grow their knowledge in a peer-to-peer learning environment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AboutCard icon={<Target className="text-red-500" />} text="Connect with Developers" />
              <AboutCard icon={<Shield className="text-blue-500" />} text="Learn Industry Standards" />
              <AboutCard icon={<Zap className="text-yellow-500" />} text="Build Modern Apps" />
              <AboutCard icon={<Globe className="text-green-500" />} text="Global Network" />
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-green-400 rounded-3xl blur-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-500" />
            
            <div className="relative aspect-[4/3] rounded-3xl border border-slate-200 overflow-hidden shadow-2xl bg-slate-100">
              <img 
                src={gdgPhoto} 
                alt="GDG UCI Group" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50/50 px-6 border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-slate-900">Who can join?</h2>
          <div className="bg-white p-10 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 via-green-500 to-red-500" />
            <p className="text-slate-600 text-xl leading-relaxed">
              Any student, regardless of major or experience level! Whether you're a 
              seasoned coder or just wrote your first "Hello World," there's a place 
              for you here. We welcome designers, project managers, and tech enthusiasts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutCard = ({ icon, text }) => (
  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all">
    <div className="p-2 bg-white rounded-lg shadow-sm">
      {icon}
    </div>
    <p className="font-bold text-slate-700 text-sm">{text}</p>
  </div>
);

export default About;