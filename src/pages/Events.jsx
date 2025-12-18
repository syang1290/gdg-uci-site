import React from 'react';
import { Calendar, MapPin, Clock, ExternalLink, Sparkles, ArrowRight } from 'lucide-react';

const Events = () => {
  const upcomingEvents = [
    {
      title: "Google Cloud Study Jam",
      date: "Jan 20, 2026",
      time: "6:00 PM - 8:00 PM",
      location: "DBH 6011",
      description: "Get hands-on experience with Google Cloud Platform and earn badges.",
      link: "#"
    },
    {
      title: "Intro to Flutter Workshop",
      date: "Feb 5, 2026",
      time: "5:00 PM - 7:00 PM",
      location: "ICS 174",
      description: "Learn how to build cross-platform mobile apps with one codebase.",
      link: "#"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <section className="relative py-16 px-6 overflow-hidden bg-slate-50/50 border-b border-slate-100">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-80 h-80 bg-green-100/40 blur-[90px] rounded-full -z-10 animate-drift" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-80 h-80 bg-blue-100/40 blur-[90px] rounded-full -z-10 animate-drift-slow" />
        
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles size={13} className="text-yellow-500" /> Winter 2026 Season
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tight text-slate-900 leading-tight">
            Upcoming <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-green-500 via-yellow-500 to-red-500 animate-shimmer">Events</span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
            Join us for hands-on workshops, speaker sessions, and hackathons designed to jumpstart your career in tech.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="group relative p-1 bg-white rounded-[32px] transition-all duration-500 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-red-500/20 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative p-8 bg-white border border-slate-100 rounded-[30px] shadow-sm group-hover:shadow-2xl group-hover:shadow-blue-100/50 transition-all h-full flex flex-col">
                  <div className="flex justify-between items-start mb-8">
                    <div className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-black uppercase tracking-wider border border-blue-100">
                      RSVP Open
                    </div>
                    <a href={event.link} className="p-2 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors">
                    {event.title}
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3 text-slate-500 font-medium">
                      <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                        <Calendar size={18} className="text-blue-500" />
                      </div>
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 font-medium">
                      <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-green-50 transition-colors">
                        <Clock size={18} className="text-green-500" />
                      </div>
                      <span className="text-sm">{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 font-medium sm:col-span-2">
                      <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-red-50 transition-colors">
                        <MapPin size={18} className="text-red-500" />
                      </div>
                      <span className="text-sm">{event.location}</span>
                    </div>
                  </div>

                  <p className="text-slate-500 mb-10 leading-relaxed font-medium flex-grow">
                    {event.description}
                  </p>

                  <button className="group/btn flex items-center justify-center gap-2 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-slate-100 hover:shadow-blue-200">
                    Register Now
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-50/50 rounded-[40px] p-12 text-center border border-slate-100 relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-100/30 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-1000" />
            
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Looking for past workshops?</h3>
            <p className="text-slate-500 font-medium mb-8">All our technical sessions are recorded and uploaded to YouTube.</p>
            <button className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700 transition-colors">
              Visit our YouTube Channel <ExternalLink size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;