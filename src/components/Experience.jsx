import { motion } from 'framer-motion';
import { experience, certifications } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative min-h-screen py-20">
      <div className="absolute inset-0 bg-dots opacity-20" />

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
            <span className="text-cyber-green">$</span> cat timeline.log
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            <span className="text-gradient-cyber">&lt;</span>EXPERIENCE
            <span className="text-gradient-cyber">/&gt;</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-[1px]">
            <div className="w-full h-full bg-gradient-to-b from-cyber-cyan via-cyber-magenta to-cyber-green opacity-30" />
          </div>

          {/* Experience entries */}
          {experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-14 md:pl-16 pb-12"
            >
              {/* Timeline node */}
              <div className="absolute left-2 md:left-4 top-1 w-5 h-5 rounded-full border-2 border-cyber-cyan bg-cyber-bg flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
              </div>

              {/* Content */}
              <div className="neon-border rounded-lg p-6 bg-cyber-card group hover:border-cyber-cyan/50 transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{exp.role}</h3>
                    <p className="font-mono text-sm text-cyber-cyan">{exp.company} <span className="text-cyber-dim">· {exp.type}</span></p>
                  </div>
                  <span className="font-mono text-xs text-cyber-dim mt-2 sm:mt-0 px-3 py-1 rounded-full border border-cyber-line bg-cyber-bg/50">
                    {exp.period}
                  </span>
                </div>

                {/* Highlights */}
                <div className="space-y-2">
                  {exp.highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                      className="flex items-start gap-2"
                    >
                      <span className="text-cyber-green mt-1 text-xs">▸</span>
                      <p className="font-mono text-xs text-cyber-text leading-relaxed">{h}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative pl-14 md:pl-16 pb-12"
          >
            {/* Timeline node */}
            <div className="absolute left-2 md:left-4 top-1 w-5 h-5 rounded-full border-2 border-cyber-magenta bg-cyber-bg flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-cyber-magenta animate-pulse" />
            </div>

            <div className="neon-border rounded-lg p-6 bg-cyber-card hover:border-cyber-magenta/50 transition-all duration-300">
              <h3 className="font-display text-lg font-bold text-white mb-4">Certifications & Awards</h3>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    className="flex items-start justify-between gap-4 p-3 rounded border border-cyber-line/50 bg-cyber-bg/30"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-cyber-magenta mt-0.5">◆</span>
                      <p className="font-mono text-xs text-cyber-text">{cert.name}</p>
                    </div>
                    <span className="font-mono text-[10px] text-cyber-dim whitespace-nowrap">{cert.date}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
