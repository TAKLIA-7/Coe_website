import { motion } from 'motion/react';
import { Github, Twitter, Mail, ExternalLink } from 'lucide-react';

const team = [
  {
    name: 'Alex Mercer',
    role: 'Founder & Head of Red Team',
    image: 'https://i.pravatar.cc/150?u=alex',
    tag: 'Offensive Security',
    tagColor: 'text-red-400 bg-red-500/10 border-red-500/20',
  },
  {
    name: 'Sarah Chen',
    role: 'Lead Cryptography Researcher',
    image: 'https://i.pravatar.cc/150?u=sarah',
    tag: 'Cryptography',
    tagColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    name: 'Marcus Johnson',
    role: 'Blue Team Lead',
    image: 'https://i.pravatar.cc/150?u=marcus',
    tag: 'Defense & SOC',
    tagColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Community Manager',
    image: 'https://i.pravatar.cc/150?u=elena',
    tag: 'Community',
    tagColor: 'text-green-400 bg-green-500/10 border-green-500/20',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-28 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/6 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-slate-400 tracking-widest uppercase font-mono border border-white/10 bg-white/5 px-4 py-1.5 rounded-full inline-block mb-4">
            Core Team
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-white mb-4 glow-text">
            Meet the architects
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Our community is driven by passionate students and industry mentors
            dedicated to advancing cyber security.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto mb-24">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="glow-panel rounded-2xl p-6 text-center h-full flex flex-col items-center hover:-translate-y-1 transition-transform duration-300">
                {/* Avatar */}
                <div className="relative w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-blue-500/40 transition-colors shadow-lg flex-shrink-0">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-overlay" />
                </div>

                {/* Tag */}
                <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border font-mono mb-3 ${member.tagColor}`}>
                  {member.tag}
                </span>

                <h3 className="text-base font-semibold font-display text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium mb-5 leading-snug">{member.role}</p>

                {/* Social icons */}
                <div className="flex items-center justify-center gap-2 mt-auto">
                  {[Github, Twitter, Mail].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Join / CTA Banner ── */}
        <motion.div
          id="join"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl glow-panel overflow-hidden"
        >
          {/* Inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-cyan-500/10 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

          <div className="relative z-10 px-8 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <span className="text-xs font-mono text-blue-400 tracking-widest uppercase border border-blue-500/20 bg-blue-500/10 px-3 py-1 rounded-full inline-block mb-4">
                Open Enrollment
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-white mb-4 glow-text leading-tight">
                Ready to level up your security skills?
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Join 1,000+ students. No prerequisites. Just a passion for
                cybersecurity and a drive to learn.
              </p>
            </div>

            <div className="flex flex-col gap-4 items-center flex-shrink-0">
              <a
                href="#"
                className="group inline-flex items-center gap-2 px-10 py-4 rounded-2xl text-white font-semibold bg-blue-600 hover:bg-blue-500 transition-all shadow-[0_0_40px_rgba(37,99,235,0.5)] hover:shadow-[0_0_60px_rgba(37,99,235,0.7)] hover:-translate-y-0.5 text-base"
              >
                Apply Now
                <ExternalLink className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              </a>
              <span className="text-xs text-slate-500">Free to join · Accepting new members</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
