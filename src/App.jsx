import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Users, Calendar, Code, ChevronRight } from 'lucide-react';
import About from './pages/About'; 
import Board from './pages/Board';
import Events from './pages/Events';
import Resources from './pages/Resources';
import Join from './pages/Join';

const Home = () => (
  <>
    <header className="px-8 py-20 max-w-6xl mx-auto text-center">
      <h1 className="text-6xl font-extrabold tracking-tight mb-6">
        Build for the{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500 animate-gradient-x">
          Future
        </span>{" "}
        at UCI
      </h1>
      <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
        Google Developer Groups at UCI is a community for students interested in 
        Google developer technologies and modern software engineering.
      </p>
      <div className="flex justify-center gap-4">
        <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition shadow-lg">
          View Upcoming Events <ChevronRight size={20} />
        </button>
      </div>
    </header>

    <section className="bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        <FeatureCard 
          icon={<Code className="text-blue-500" size={32} />}
          title="Workshops"
          desc="Hands-on sessions with Flutter, Firebase, Cloud, and AI."
        />
        <FeatureCard 
          icon={<Calendar className="text-green-500" size={32} />}
          title="Hackathons"
          desc="Collaborate on real-world projects and build your portfolio."
        />
        <FeatureCard 
          icon={<Users className="text-red-500" size={32} />}
          title="Networking"
          desc="Connect with industry professionals and fellow Anteaters."
        />
      </div>
    </section>
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-700">
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/75 border-b border-slate-200/60 px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10">
                <div className="absolute inset-0 bg-slate-900 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-slate-200" />
                
                <div className="relative flex items-center gap-0.5 font-black text-white text-lg tracking-tighter">
                  <span className="text-blue-400 group-hover:text-blue-300 transition-colors">{"<"}</span>
                  <span className="text-red-400 group-hover:text-red-300 transition-colors">{">"}</span>
                </div>
              </div>

              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tighter text-slate-900">
                  GDG <span className="text-blue-600">@</span> UCI
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
                  Google Developer Groups
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-8 font-bold text-sm uppercase tracking-wide">
              <NavLink to="/about">About Us</NavLink>
              <NavLink to="/events">Events</NavLink>
              <NavLink to="/board">Board</NavLink>
              <NavLink to="/resources">Resources</NavLink>
              <Link 
                to="/join" 
                className="bg-slate-900 text-white px-6 py-2.5 rounded-xl hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
              >
                Join Us
              </Link>
            </div>
          </div>
        </nav>

        <main className="pt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/board" element={<Board />} />
            <Route path="/events" element={<Events />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/join" element={<Join />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function NavLink({ to, children }) {
  return (
    <Link to={to} className="text-slate-500 hover:text-slate-900 transition-colors relative group py-2">
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-8 border border-slate-100 rounded-2xl bg-slate-50 hover:shadow-lg transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-slate-600">{desc}</p>
    </div>
  );
}

export default App;