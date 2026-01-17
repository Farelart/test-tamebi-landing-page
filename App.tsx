import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Methodology from './components/Methodology';
import Expertise from './components/Expertise';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#1c1c1c] text-[#f4f4f0] selection:bg-[#ff4405] selection:text-white">
      <Navbar />
      
      <main className="w-full">
        <Hero />
        <Problem />
        <Methodology />
        <Expertise />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;