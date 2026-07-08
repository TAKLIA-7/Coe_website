import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lock, ChevronDown, ShieldAlert, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Spline — keeps initial bundle light
const Spline = lazy(() => import('@splinetool/react-spline'));

const SPLINE_URL = 'https://prod.spline.design/h7mGxYI2h7MckRMe/scene.splinecode';

function canLoadSpline(): boolean {
  const isLowEnd = navigator.hardwareConcurrency <= 2;
  const testCanvas = document.createElement('canvas');
  const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
  return !isLowEnd && !!gl;
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [splineReady, setSplineReady] = useState(false);
  const [showSpline, setShowSpline] = useState(false);

  // Decide after mount (needs browser APIs)
  useEffect(() => {
    setShowSpline(canLoadSpline());
  }, []);

  // Fallback timeout — if scene doesn't fire onLoad after 10s, show content anyway
  useEffect(() => {
    if (!showSpline) return;
    const t = setTimeout(() => setSplineReady(true), 10_000);
    return () => clearTimeout(t);
  }, [showSpline]);

  // Scroll parallax on the text overlay
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(overlayRef.current, {
        y: -60,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden flex items-end md:items-center"
    >
      {/* ── 1. SPLINE FULL-BLEED BACKGROUND ── */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          // Scene gets global mouse events so 3D reacts everywhere
          pointerEvents: showSpline ? 'all' : 'none',
          zIndex: 0,
        }}
      >
        {/* Dark fallback shown before/instead of Spline */}
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: splineReady ? 0 : 1, zIndex: 1, pointerEvents: 'none' }}
        >
          <FallbackBackground />
        </div>

        {/* Spline scene */}
        {showSpline && (
          <Suspense fallback={null}>
            <div
              className="absolute inset-0 w-full h-full transition-opacity duration-1000"
              style={{ opacity: splineReady ? 1 : 0, zIndex: 0 }}
            >
              <Spline
                scene={SPLINE_URL}
                onLoad={(splineApp) => {
                  try {
                    // List of template UI objects and text layers to hide from the Spline scene
                    const objectsToHide = [
                      'UI', 'Ellipse', 'Rectangle 3', 'Text 7', 'Rectangle 2', 
                      'Text 6', 'Rectangle', 'Text 5', 'Text 4', 'Text 3', 
                      'Text 2', 'Text'
                    ];
                    
                    objectsToHide.forEach(name => {
                      const obj = splineApp.findObjectByName(name);
                      if (obj) {
                        obj.visible = false;
                      }
                    });
                  } catch (err) {
                    console.error('Error hiding template objects in Spline scene:', err);
                  }
                  setSplineReady(true);
                }}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          </Suspense>
        )}
      </div>

      {/* ── 2. GRADIENT OVERLAYS — blend scene into site ── */}
      {/* Left-side dark gradient so text stays readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,8,17,0.92) 0%, rgba(5,8,17,0.75) 40%, rgba(5,8,17,0.15) 70%, transparent 100%)',
          zIndex: 1,
        }}
      />
      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #050811)',
          zIndex: 1,
        }}
      />
      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, transparent, rgba(5,8,17,0.6))',
          zIndex: 1,
        }}
      />

      {/* ── 3. CONTENT OVERLAY ── pointer-events: none on wrapper, re-enabled on buttons/links */}
      <div
        ref={overlayRef}
        className="relative w-full pointer-events-none"
        style={{ zIndex: 2 }}
      >
        <div className="container mx-auto px-6 pt-36 pb-32 md:pt-40 md:pb-36 max-w-3xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glow-panel text-slate-300 text-sm font-medium mb-7 pointer-events-auto"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            <Lock className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
            College Cyber Security Community
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl xl:text-7xl font-display font-semibold tracking-tight text-white mb-6 leading-[1.06] glow-text"
          >
            Defending the
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-white">
              digital frontier
            </span>
            <br />
            together.
          </motion.h1>

          {/* Sub-text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="text-lg md:text-xl text-slate-400 max-w-xl mb-10 leading-relaxed"
          >
            Join a community of ethical hackers, security researchers, and
            developers. Learn real-world threat detection, zero-day exploitation,
            and behavioral analysis.
          </motion.p>

          {/* CTA Buttons — re-enable pointer events */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-14 pointer-events-auto"
          >
            <a
              href="#join"
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold text-sm bg-blue-600 hover:bg-blue-500 transition-all shadow-[0_0_30px_rgba(37,99,235,0.55)] hover:shadow-[0_0_45px_rgba(37,99,235,0.75)] hover:-translate-y-0.5 active:scale-95"
            >
              Join the Community
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-slate-300 bg-white/5 border border-white/15 hover:bg-white/10 hover:border-white/25 transition-all text-sm font-medium hover:-translate-y-0.5"
            >
              Explore More
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex items-center gap-8 md:gap-12"
          >
            {[
              { value: '1,024+', label: 'Active Members' },
              { value: '3', label: 'Live CTFs' },
              { value: '48+', label: 'Workshops' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-2xl md:text-3xl font-display font-bold text-white leading-none">
                  {s.value}
                </span>
                <span className="text-xs text-slate-500 font-medium mt-1">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── 4. FLOATING HUD BADGES (re-enable pointer events for hover) ── */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute bottom-24 right-6 md:right-12 glow-panel rounded-xl px-4 py-3 flex items-center gap-3 pointer-events-none"
        style={{ zIndex: 3 }}
      >
        <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
          <ShieldAlert className="w-4 h-4 text-red-400" />
        </div>
        <div>
          <p className="text-xs text-white font-semibold">Threat Neutralized</p>
          <p className="text-[10px] text-slate-500 font-mono">192.168.1.42 • Port 8443</p>
        </div>
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-1 flex-shrink-0" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="absolute top-28 right-6 md:right-16 glow-panel rounded-xl px-4 py-3 flex items-center gap-2 pointer-events-none"
        style={{ zIndex: 3 }}
      >
        <Terminal className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
        <span className="text-xs font-mono text-slate-300">scan --exploit active</span>
        <span className="text-xs font-mono text-green-400 animate-pulse">█</span>
      </motion.div>

      {/* ── 5. SCROLL INDICATOR ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 pointer-events-none"
        style={{ zIndex: 3 }}
      >
        <span className="text-[10px] font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}

/** Animated fallback shown while Spline is loading or on low-end devices */
function FallbackBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Glows */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-600/12 rounded-full blur-[130px]" />
      <div className="absolute bottom-1/4 right-1/3 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 right-1/2 w-[600px] h-[300px] bg-indigo-600/8 rounded-full blur-[120px]" />

      {/* Orbiting graphic */}
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center">
        <div className="relative w-72 h-72 lg:w-96 lg:h-96">
          <div className="absolute inset-0 rounded-full border border-blue-500/15 animate-[spin_25s_linear_infinite]" />
          <div className="absolute inset-6 rounded-full border border-cyan-500/12 animate-[spin_18s_linear_infinite_reverse]" />
          <div className="absolute inset-12 rounded-full border border-blue-400/10 animate-[spin_12s_linear_infinite]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-500/20 blur-sm" />
          </div>
          {/* Orbiting dots */}
          {[0, 72, 144, 216, 288].map((deg) => (
            <div
              key={deg}
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-blue-400/50"
              style={{ transform: `rotate(${deg}deg) translateX(150px) translate(-50%,-50%)` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
