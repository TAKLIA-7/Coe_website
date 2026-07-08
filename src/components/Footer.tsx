import { Shield, Github, Twitter, Mail, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Community: ['Workshops', 'CTF Events', 'Bug Bounty', 'Discord'],
  Resources: ['Learning Path', 'Write-ups', 'Tools', 'Research'],
  Legal: ['Privacy Policy', 'Terms of Use', 'Code of Conduct'],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#050811] relative z-10 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 pt-16 pb-10 relative z-10">
        {/* Top: Brand + Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 text-white font-display font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                <Shield className="w-4 h-4 text-blue-400" />
              </div>
              <span>CyberCore</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6 max-w-[200px]">
              A college-level community defending the digital frontier together.
            </p>
            <div className="flex items-center gap-2">
              {[Github, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 hover:border-white/15 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-slate-300 tracking-widest uppercase mb-4 font-mono">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      {link}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} CyberCore Community. All rights reserved.
          </p>
          <p className="text-xs text-slate-700 font-mono">
            Built by students, for students. 🛡️
          </p>
        </div>
      </div>
    </footer>
  );
}
