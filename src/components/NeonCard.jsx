import { motion } from 'framer-motion';

export default function NeonCard({ children, className = '', color = '#00fff0', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 0 10px ${color}44, 0 0 30px ${color}22, inset 0 0 30px ${color}11`,
      }}
      className={`relative rounded-lg border border-cyber-line bg-cyber-card p-6 transition-all duration-300 ${className}`}
      style={{
        '--neon-color': color,
      }}
    >
      {/* Corner accents */}
      <div
        className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl-lg opacity-50"
        style={{ borderColor: color }}
      />
      <div
        className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 rounded-tr-lg opacity-50"
        style={{ borderColor: color }}
      />
      <div
        className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 rounded-bl-lg opacity-50"
        style={{ borderColor: color }}
      />
      <div
        className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br-lg opacity-50"
        style={{ borderColor: color }}
      />

      {children}
    </motion.div>
  );
}
