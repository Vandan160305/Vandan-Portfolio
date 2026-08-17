import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-[60vh] flex items-center py-20">
      <div className="absolute inset-0 bg-dots opacity-20" />

      <div className="max-w-3xl mx-auto px-6 w-full text-center">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-mono text-sm text-cyber-dim mb-2">
            <span className="text-cyber-green">$</span> ssh vandan@portfolio
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-gradient-cyber">&lt;</span>LET'S CONNECT
            <span className="text-gradient-cyber">/&gt;</span>
          </h2>
          <p className="font-mono text-sm text-cyber-dim max-w-md mx-auto">
            Ready to collaborate on data-driven projects? Drop me a line.
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
        >
          {[
            {
              label: 'EMAIL',
              value: personalInfo.email,
              href: `mailto:${personalInfo.email}`,
              color: '#00fff0',
            },
            {
              label: 'GITHUB',
              value: 'Vandan160305',
              href: personalInfo.github,
              color: '#ff00ff',
            },
            {
              label: 'LINKEDIN',
              value: 'patel-vandan',
              href: personalInfo.linkedin,
              color: '#39ff14',
            },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="group relative p-5 rounded-lg border border-cyber-line bg-cyber-card text-center transition-all duration-300 hover:border-opacity-50"
              style={{ '--hover-color': item.color }}
            >
              <div
                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at center, ${item.color}08, transparent 70%)`,
                  boxShadow: `0 0 20px ${item.color}22, inset 0 0 20px ${item.color}11`,
                }}
              />
              <div className="relative z-10">
                <p className="font-mono text-[10px] tracking-wider mb-2" style={{ color: item.color }}>
                  {item.label}
                </p>
                <p className="font-mono text-xs text-cyber-text group-hover:text-white transition-colors">
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-cyber-line pt-8"
        >
          <p className="font-mono text-xs text-cyber-dim">
            <span className="text-cyber-cyan">0x</span> VANDAN PATEL · DATA ANALYST
          </p>
          <p className="font-mono text-[10px] text-cyber-dim/50 mt-2">
            Designed & built with ◆ using React + Tailwind + GSAP
          </p>
          <p className="font-mono text-[10px] text-cyber-dim/30 mt-1">
            © {new Date().getFullYear()} All systems nominal.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
