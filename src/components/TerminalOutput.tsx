import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';

const HACKING_LOGS = [
  "Initializing remote connection... SUCCESS",
  "Bypassing firewall... BYPASSED",
  "Decrypting mainframe hash... 14%",
  "Decrypting mainframe hash... 45%",
  "Decrypting mainframe hash... 89%",
  "Decrypting mainframe hash... 100%",
  "Access granted to restricted server.",
  "Extracting node topology...",
  "Deploying countermeasures...",
  "Node 1: Online [192.168.1.14]",
  "Node 2: Online [192.168.1.55]",
  "Establishing secure tunnel...",
  "WARNING: Intrusion detected. Evading...",
  "Routing through proxy servers...",
  "Connection established. Waiting for input...",
];

export default function TerminalOutput() {
  const [logs, setLogs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < HACKING_LOGS.length) {
        setLogs(prev => [...prev, HACKING_LOGS[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, Math.random() * 500 + 300); // Random typing speed

    return () => clearInterval(interval);
  }, []);

  // auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="w-full max-w-4xl mx-auto -mt-10 mb-20 relative z-20 px-6">
      <div className="glow-panel rounded-xl overflow-hidden font-mono text-sm sm:text-base border border-blue-500/30 bg-[#050811]">
        {/* Header */}
        <div className="bg-black/60 border-b border-white/10 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Secure Terminal</span>
          <div className="w-4 h-4"></div> {/* spacer */}
        </div>
        
        {/* Terminal Body */}
        <div 
          ref={containerRef}
          className="p-4 sm:p-6 h-[250px] overflow-y-auto bg-[#0a0f1c]/90 text-green-400 flex flex-col justify-start"
        >
          {logs.map((log, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -5 }} 
              animate={{ opacity: 1, x: 0 }}
              className="mb-2 leading-tight"
            >
              <span className="text-blue-500 mr-2">{'>'}</span>
              <span className="opacity-90 shadow-green-400 drop-shadow-md">{log}</span>
            </motion.div>
          ))}
          {logs.length < HACKING_LOGS.length && (
            <motion.div 
              animate={{ opacity: [0, 1, 0] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-2 h-4 bg-green-400 mt-1 inline-block"
            />
          )}
        </div>
      </div>
    </div>
  );
}
