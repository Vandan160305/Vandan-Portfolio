import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import TerminalWindow from './TerminalWindow';
import { personalInfo } from '../data/portfolioData';

const TERMINAL_LINES = [
  { prefix: '~', cmd: 'cat about.txt', color: 'text-cyber-cyan' },
  { prefix: '', cmd: '', color: 'text-cyber-text' },
  { prefix: '', cmd: 'Professional Summary', color: 'text-cyber-green font-bold' },
  { prefix: '', cmd: '', color: 'text-cyber-text' },
];

export default function About() {
  const [visibleLines, setVisibleLines] = useState(0);
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const totalLines = 14;
          for (let i = 0; i <= totalLines; i++) {
            setTimeout(() => setVisibleLines(i), i * 80);
          }
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const summaryWords = personalInfo.summary.split(' ');

  return (
    <section id="about" ref={sectionRef} className="relative min-h-screen flex items-center py-20">
      {/* Background dots */}
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="max-w-5xl mx-auto px-6 w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-mono text-sm text-cyber-dim mb-2">
            <span className="text-cyber-green">$</span> cd /about
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            <span className="text-gradient-cyber">&lt;</span>ABOUT
            <span className="text-gradient-cyber">/&gt;</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Terminal */}
          <div className="lg:col-span-3">
            <TerminalWindow title="vandan@portfolio: ~/about">
              <div className="space-y-1">
                {/* Boot lines */}
                {TERMINAL_LINES.map((line, i) => (
                  <div key={i} className={`${line.color} min-h-[1.25rem]`}>
                    {line.prefix && (
                      <span className="text-cyber-magenta">❯</span>
                    )}
                    {line.prefix && (
                      <span className="text-cyber-green"> {line.prefix}</span>
                    )}
                    {line.cmd && <span className="text-cyber-dim"> {line.cmd}</span>}
                  </div>
                ))}

                {/* Summary text, word by word */}
                <div className="min-h-[6rem]">
                  {summaryWords.map((word, i) => (
                    <span
                      key={i}
                      className={`inline-block transition-opacity duration-100 mr-1 ${
                        i < visibleLines ? 'opacity-100' : 'opacity-0'
                      } text-cyber-text`}
                    >
                      {word}
                    </span>
                  ))}
                </div>

                {/* Cursor */}
                <div className="mt-4">
                  <span className="text-cyber-green">❯</span>
                  <span className="text-cyber-dim"> <span className="text-cyber-cyan">echo</span> $CONTACT</span>
                  <span className="inline-block w-2 h-4 bg-cyber-cyan animate-pulse-neon ml-1" />
                </div>
              </div>
            </TerminalWindow>
          </div>

          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="neon-border rounded-lg p-5 bg-cyber-card"
            >
              <h3 className="text-xs font-mono text-cyber-cyan mb-3 tracking-wider">LOCATION</h3>
              <p className="text-cyber-text text-sm">{personalInfo.location}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="neon-border rounded-lg p-5 bg-cyber-card"
            >
              <h3 className="text-xs font-mono text-cyber-cyan mb-3 tracking-wider">EMAIL</h3>
              <a href={`mailto:${personalInfo.email}`} className="text-cyber-green text-sm hover:underline">
                {personalInfo.email}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="neon-border rounded-lg p-5 bg-cyber-card"
            >
              <h3 className="text-xs font-mono text-cyber-cyan mb-3 tracking-wider">PHONE</h3>
              <p className="text-cyber-text text-sm">{personalInfo.phone}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="neon-border rounded-lg p-5 bg-cyber-card"
            >
              <h3 className="text-xs font-mono text-cyber-cyan mb-3 tracking-wider">STATUS</h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
                <span className="text-cyber-green text-sm">Open to opportunities</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
