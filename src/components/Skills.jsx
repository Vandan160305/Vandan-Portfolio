import { motion } from 'framer-motion';
import NeonCard from './NeonCard';
import { skills } from '../data/portfolioData';

const skillColors = ['#00fff0', '#ff00ff', '#39ff14', '#00fff0'];

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="relative min-h-screen flex items-center py-20">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-sm text-cyber-dim mb-2">
            <span className="text-cyber-green">$</span> ls ./skills --verbose
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            <span className="text-gradient-cyber">&lt;</span>SKILL_MATRIX
            <span className="text-gradient-cyber">/&gt;</span>
          </h2>
          <p className="font-mono text-sm text-cyber-dim mt-3">
            <span className="text-cyber-magenta">→</span> Total modules loaded: {categories.length}
          </p>
        </motion.div>

        {/* Skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map(([category, data], idx) => (
            <NeonCard key={category} color={skillColors[idx]} delay={idx * 0.1}>
              <div className="space-y-4">
                {/* Category header */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-mono"
                    style={{
                      background: `${skillColors[idx]}11`,
                      border: `1px solid ${skillColors[idx]}33`,
                      color: skillColors[idx],
                    }}
                  >
                    {data.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white tracking-wider uppercase">
                      {category}
                    </h3>
                    <p className="font-mono text-[10px] text-cyber-dim">
                      {data.items.length} items loaded
                    </p>
                  </div>
                </div>

                {/* Skill items */}
                <div className="space-y-2">
                  {data.items.map((skill, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.1 + i * 0.05 }}
                      className="flex items-start gap-2 font-mono text-xs"
                    >
                      <span style={{ color: skillColors[idx] }} className="mt-0.5">▸</span>
                      <span className="text-cyber-text">{skill}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Progress bar decoration */}
                <div className="pt-2">
                  <div className="h-[2px] bg-cyber-line rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: idx * 0.2, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${skillColors[idx]}, transparent)` }}
                    />
                  </div>
                </div>
              </div>
            </NeonCard>
          ))}
        </div>
      </div>
    </section>
  );
}
