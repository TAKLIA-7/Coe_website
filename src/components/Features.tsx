import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal, Shield, Network, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Offensive Security Labs',
    description: 'Practice penetration testing in safely isolated environments mimicking enterprise networks.',
    icon: Terminal,
    visual: (
      <div className="absolute inset-0 flex items-center justify-center p-8">
         <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent mix-blend-overlay"></div>
         <div className="w-full h-full border border-white/10 rounded-lg bg-black/40 p-4 font-mono text-xs text-slate-300 overflow-hidden flex flex-col justify-end relative backdrop-blur-md">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <p className="opacity-50">&gt; scanning target network...</p>
            <p className="opacity-70">&gt; found open ports: 22, 80, 443</p>
            <p className="opacity-90">&gt; analyzing vulnerabilities...</p>
            <p className="text-white mt-1 animate-pulse">_</p>
         </div>
      </div>
    )
  },
  {
    title: 'Defensive Architecture',
    description: 'Learn to harden systems against novel attack vectors.',
    icon: Shield,
  },
  {
    title: 'Alumni Network',
    description: 'Connect with graduates working at top tech companies.',
    icon: Network,
  },
  {
    title: 'Zero-Day Research',
    description: 'Participate in bug bounty programs alongside seasoned hunters.',
    icon: Zap,
  }
];

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=2000',
            pin: true,
            scrub: 1,
          }
        });
        
        tl.to(wrapper, {
          x: () => -(wrapper.scrollWidth - window.innerWidth + window.innerWidth * 0.1),
          ease: 'none',
        });
      });
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={containerRef} className="md:h-screen w-full relative overflow-hidden bg-[#050811] flex flex-col md:flex-row md:items-center py-24 md:py-0">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] -z-10" />

      <div className="md:absolute top-16 left-6 md:left-16 z-20 px-6 md:px-0 mb-12 md:mb-0 w-full md:w-auto relative">
        <h2 className="text-sm font-medium text-slate-300 tracking-wider uppercase mb-2">Features</h2>
        <h3 className="text-3xl md:text-5xl font-display font-medium text-white mb-4 glow-text">
          Built for hands-on learning
        </h3>
        <p className="text-slate-400 text-lg max-w-md">
          We focus on practical application over theory. Here's what sets our community apart.
        </p>
      </div>

      <div ref={wrapperRef} className="flex flex-col md:flex-row gap-8 px-6 md:px-[10vw] pt-0 md:pt-32 w-full md:w-max items-center">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className={`group relative overflow-hidden rounded-2xl glow-panel transition-all shrink-0 h-[400px] w-full ${feature.visual ? 'md:w-[600px]' : 'md:w-[400px]'}`}
            >
              {feature.visual && feature.visual}
              
              <div className={`relative z-10 p-8 h-full flex flex-col ${feature.visual ? 'justify-start' : 'justify-end'}`}>
                {!feature.visual && (
                   <div className="mb-auto">
                     <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-200 mb-4">
                        <Icon className="w-6 h-6" />
                     </div>
                   </div>
                )}
                
                <div className={feature.visual ? 'mt-auto pt-32' : ''}>
                  {feature.visual ? (
                    <div className="relative z-10 p-4 bg-black/60 rounded-xl backdrop-blur-md border border-white/10 mt-auto inline-block">
                      <h4 className="text-xl font-medium font-display text-white mb-2 flex items-center gap-2">
                        <Icon className="w-5 h-5 text-slate-300" />
                        {feature.title}
                      </h4>
                      <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                        {feature.description}
                      </p>
                    </div>
                  ) : (
                    <>
                      <h4 className="text-2xl font-medium font-display text-white mb-3">{feature.title}</h4>
                      <p className="text-base text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
