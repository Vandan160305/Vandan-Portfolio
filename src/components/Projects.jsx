import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="relative">
      {/* Section header */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-cyber-dim mb-2">
            <span className="text-cyber-green">$</span> ./showcase.sh --all
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            <span className="text-gradient-cyber">&lt;</span>PROJECTS
            <span className="text-gradient-cyber">/&gt;</span>
          </h2>
        </motion.div>
      </div>

      {/* Full-screen cinematic project cards */}
      {projects.map((project, idx) => (
        <ProjectSlide key={project.id} project={project} index={idx} />
      ))}
    </section>
  );
}

function ProjectSlide({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: '-20%', once: false });

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center py-20 overflow-hidden"
    >
      {/* Background accent glow */}
      <div
        className="absolute inset-0 opacity-5 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(ellipse at ${index % 2 === 0 ? '30%' : '70%'} 50%, ${project.color}44, transparent 70%)`,
          opacity: isInView ? 0.1 : 0,
        }}
      />

      {/* Large background number */}
      <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 z-0">
        <span
          className="font-display text-[12rem] md:text-[18rem] font-black opacity-[0.03] select-none"
          style={{ color: project.color }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Project info */}
          <div>
            {/* Date badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4"
            >
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-mono border"
                style={{
                  color: project.color,
                  borderColor: `${project.color}44`,
                  background: `${project.color}11`,
                }}
              >
                {project.date}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-xl md:text-2xl font-bold text-white mb-6 leading-tight"
            >
              {project.title}
            </motion.h3>

            {/* Highlights */}
            <div className="space-y-3">
              {project.highlights.map((highlight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                  <p className="font-mono text-xs text-cyber-text leading-relaxed">{highlight}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Metrics */}
          <div className="grid grid-cols-2 gap-4">
            {project.metrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative rounded-lg border border-cyber-line bg-cyber-card p-5 text-center group cursor-default"
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at center, ${project.color}11, transparent 70%)`,
                    boxShadow: `inset 0 0 30px ${project.color}11`,
                  }}
                />
                <div className="relative z-10">
                  <p
                    className="font-display text-2xl md:text-3xl font-black mb-1"
                    style={{ color: project.color }}
                  >
                    {metric.value}
                  </p>
                  <p className="font-mono text-[10px] text-cyber-dim uppercase tracking-wider">
                    {metric.label}
                  </p>
                </div>
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l opacity-30" style={{ borderColor: project.color }} />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r opacity-30" style={{ borderColor: project.color }} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
