import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Users, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: BookOpen,
    title: 'Learn & Train',
    description: 'We host weekly workshops on cryptography, web exploitation, reverse engineering, and network security.',
  },
  {
    icon: Users,
    title: 'Collaborate & Hack',
    description: 'Form teams and participate in global Capture The Flag (CTF) competitions to test your skills in real-world scenarios.',
  },
  {
    icon: Trophy,
    title: 'Defend & Conquer',
    description: 'Apply your knowledge to build secure systems, hunt for bugs, and earn certifications recognized in the industry.',
  },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const container = containerRef.current;
      const leftContent = leftContentRef.current;
      const rightContent = rightContentRef.current;
      
      if (!container || !leftContent || !rightContent) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // Desktop: Pin the left side content
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          pin: leftContent,
          pinSpacing: false,
        });

        // Fade in/out right side items
        stepRefs.current.forEach((step) => {
          if (!step) return;
          gsap.fromTo(step, 
            { opacity: 0.2, scale: 0.9 },
            {
              opacity: 1,
              scale: 1,
              scrollTrigger: {
                trigger: step,
                start: "top center",
                end: "bottom center",
                scrub: true,
                toggleActions: "play reverse play reverse"
              }
            }
          );
        });
      });

      mm.add("(max-width: 767px)", () => {
        // Mobile: Just simple fade up for each step
        stepRefs.current.forEach((step) => {
          if (!step) return;
          gsap.fromTo(step, 
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              scrollTrigger: {
                trigger: step,
                start: "top 80%",
                toggleActions: "play none none reverse"
              }
            }
          );
        });
      });
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row relative">
          
          {/* Pinned Left Side */}
          <div ref={leftContentRef} className="w-full md:w-1/2 min-h-[50vh] md:min-h-screen flex items-center pt-24 md:pt-0 pb-12 md:pb-0">
            <div className="max-w-xl">
              <h2 className="text-sm font-medium text-slate-300 tracking-wider uppercase mb-4">How it works</h2>
              <h3 className="text-4xl md:text-6xl font-display font-medium text-white mb-6 glow-text">
                The CyberCore Pipeline
              </h3>
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
                No prerequisites. No gatekeeping. Just a structured path to mastering cyber security.
              </p>
            </div>
          </div>

          {/* Scrolling Right Side */}
          <div ref={rightContentRef} className="w-full md:w-1/2 py-12 md:py-[50vh] flex flex-col gap-8 md:gap-[30vh]">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  ref={el => stepRefs.current[index] = el}
                  className="glow-panel rounded-2xl p-10 md:p-12 transition-all w-full max-w-lg ml-auto"
                >
                  <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-slate-200 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <h4 className="text-2xl font-medium font-display text-white mb-4 flex flex-col gap-2">
                    <span className="text-sm text-slate-400 font-mono tracking-widest uppercase">Step 0{index + 1}</span>
                    {step.title}
                  </h4>
                  
                  <p className="text-base md:text-lg text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
          
        </div>
      </div>
    </section>
  );
}
