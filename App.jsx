import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import AnimatedRoutes from './layouts/AnimatedRoutes';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col pt-20 relative text-slate-100 font-sans selection:bg-white/20 selection:text-white bg-black">
        {/* Subtle Dynamic Ambient Lighting */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-50 bg-[#000000]">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] rounded-full bg-white/[0.03] blur-[140px]" />
          <div className="absolute bottom-[0%] right-[-10%] w-[60vw] h-[60vw] max-w-[1000px] max-h-[1000px] rounded-full bg-white/[0.02] blur-[150px]" />
        </div>
        
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow flex flex-col relative z-0">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
