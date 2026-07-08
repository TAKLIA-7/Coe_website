/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TerminalOutput from './components/TerminalOutput';
import About from './components/About';
import Features from './components/Features';
import Team from './components/Team';
import Footer from './components/Footer';
import Background from './components/Background';
import SmoothScroll from './components/SmoothScroll';

export default function App() {
  return (
    <div className="min-h-screen bg-transparent text-slate-200 font-sans selection:bg-blue-500/30 selection:text-white relative">
      <SmoothScroll />
      <Background />
      <Navbar />
      
      <main>
        <Hero />
        <TerminalOutput />
        
        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <About />
        
        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <Features />
        
        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <Team />
      </main>

      <Footer />
    </div>
  );
}
