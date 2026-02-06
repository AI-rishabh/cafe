import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Features from './components/Features';
import Highlight from './components/Highlight';
import Footer from './components/Footer';
import QuizModal from './components/QuizModal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Menu />
      <Features />
      <Highlight />
      <Footer />
      {showQuiz && <QuizModal onClose={() => setShowQuiz(false)} />}
    </div>
  );
}

export default App;
