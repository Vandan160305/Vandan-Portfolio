import { motion } from 'framer-motion';
import TerminalWindow from './TerminalWindow';
import NeonCard from './NeonCard';
import { education, personalInfo } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative min-h-screen flex items-center py-20">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="max-w-5xl mx-auto px-6 w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-sm text-cyber-dim mb-2">
            <span className="text-cyber-green">$</span> neofetch --education
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            <span className="text-gradient-cyber">&lt;</span>EDUCATION
            <span className="text-gradient-cyber">/&gt;</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education card */}
          {education.map((edu, idx) => (
            <NeonCard key={idx} color="#00fff0" delay={0.1}>
              <div className="space-y-4">
                {/* ASCII art header */}
                <div className="font-mono text-cyber-cyan/30 text-[10px] leading-tight whitespace-pre">
{`  ╔══════════════════════════╗
  ║   🎓  EDUCATION  🎓     ║
  ╚══════════════════════════╝`}
                </div>

                <h3 className="font-display text-lg font-bold text-white leading-tight">
                  {edu.degree}
                </h3>

                <p className="font-mono text-sm text-cyber-text">
                  {edu.school}
                </p>

                <div className="flex items-center gap-4">
                  <div className="px-3 py-1.5 rounded border border-cyber-cyan/30 bg-cyber-cyan/5">
                    <span className="font-mono text-xs text-cyber-dim">CGPA: </span>
                    <span className="font-display text-lg font-bold text-cyber-cyan">{edu.cgpa}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-cyber-dim font-mono text-xs">
                  <span className="text-cyber-green">📅</span>
                  <span>{edu.period}</span>
                </div>

                {/* Progress bar */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-cyber-dim">COMPLETION</span>
                    <span className="font-mono text-[10px] text-cyber-cyan">84.1%</span>
                  </div>
                  <div className="h-1.5 bg-cyber-line rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '84.1%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-green rounded-full"
                    />
                  </div>
                </div>
              </div>
            </NeonCard>
          ))}

          {/* Contact / social terminal */}
          <TerminalWindow title="vandan@portfolio: ~/connect" className="self-start">
            <div className="space-y-4">
              <div>
                <span className="text-cyber-green">❯</span>
                <span className="text-cyber-dim"> ./connect.sh --social</span>
              </div>

              <div className="space-y-3 pl-2">
                <p className="text-cyber-cyan font-mono text-xs"># Available channels:</p>

                {[
                  { label: 'GitHub', url: personalInfo.github, icon: '⟳' },
                  { label: 'LinkedIn', url: personalInfo.linkedin, icon: '◇' },
                  { label: 'Email', url: `mailto:${personalInfo.email}`, icon: '✉' },
                  { label: 'Phone', url: `tel:${personalInfo.phone}`, icon: '☎' },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    target={social.url.startsWith('mailto:') || social.url.startsWith('tel:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 p-2 rounded border border-transparent hover:border-cyber-cyan/20 hover:bg-cyber-cyan/5 transition-all duration-200 group"
                  >
                    <span className="text-cyber-magenta font-mono">{social.icon}</span>
                    <span className="font-mono text-xs text-cyber-dim group-hover:text-cyber-cyan transition-colors">
                      {social.label}
                    </span>
                    <span className="font-mono text-[10px] text-cyber-dim/50 truncate flex-1 text-right">
                      {social.url.replace('mailto:', '').replace('tel:', '')}
                    </span>
                    <span className="text-cyber-green text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </motion.a>
                ))}
              </div>

              <div className="pt-2">
                <span className="text-cyber-green">❯</span>
                <span className="inline-block w-2 h-4 bg-cyber-cyan animate-pulse-neon ml-1" />
              </div>
            </div>
          </TerminalWindow>
        </div>
      </div>
    </section>
  );
}
