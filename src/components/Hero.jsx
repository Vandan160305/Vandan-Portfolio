import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlitchText from './GlitchText';
import ParticleField from './ParticleField';

const BOOT_LINES = [
  { text: '$ sudo modprobe portfolio_core', delay: 0 },
  { text: '[  OK  ] Loaded kernel module: career.driver', delay: 200 },
  { text: '[  OK  ] Mounted /dev/vandan', delay: 400 },
  { text: '$ python3 init_portfolio.py --mode=cyber', delay: 600 },
  { text: '> Initializing data pipelines......... ████████ 100%', delay: 900 },
  { text: '> Loading skill matrix................ ████████ 100%', delay: 1200 },
  { text: '> Compiling project modules........... ████████ 100%', delay: 1500 },
  { text: '> Calibrating analytics engine........ ████████ 100%', delay: 1800 },
  { text: '[  OK  ] All systems operational', delay: 2100 },
  { text: '', delay: 2300 },
];

export default function Hero() {
  const [bootComplete, setBootComplete] = useState(false);
  const [visibleLines, setVisibleLines] = useState([]);
  const globeRef = useRef(null);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, line.text]);
        if (i === BOOT_LINES.length - 1) {
          setTimeout(() => setBootComplete(true), 400);
        }
      }, line.delay);
    });
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle background */}
      <ParticleField count={50} />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 z-10" style={{ background: 'radial-gradient(circle at center, rgba(0,255,240,0.05), transparent 70%)' }} />

      {/* Boot sequence */}
      <AnimatePresence>
        {!bootComplete && (
          <motion.div
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 z-40 flex items-center justify-center bg-cyber-bg"
          >
            <div className="max-w-2xl w-full px-8">
              <div className="font-mono text-sm space-y-1">
                {visibleLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`${
                      line.includes('[  OK  ]')
                        ? 'text-cyber-green'
                        : line.includes('>')
                        ? 'text-cyber-dim'
                        : 'text-cyber-cyan'
                    }`}
                  >
                    {line}
                  </motion.div>
                ))}
                {visibleLines.length > 0 && visibleLines.length <= BOOT_LINES.length && (
                  <span className="inline-block w-2 h-4 bg-cyber-cyan animate-pulse-neon ml-1" />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main hero content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={bootComplete ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-20 text-center px-4"
      >
        {/* 3D Globe background */}
        <div ref={globeRef} className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          <GlobeCanvas />
        </div>

        {/* Status line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={bootComplete ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative z-10 mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-green/30 bg-cyber-green/5 text-cyber-green text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
            SYSTEM ONLINE — AVAILABLE FOR OPPORTUNITIES
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={bootComplete ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="relative z-10"
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-wider mb-4">
            <GlitchText text="VANDAN" className="text-gradient-cyber" />
            <br />
            <GlitchText text="PATEL" className="text-white" />
          </h1>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={bootComplete ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="relative z-10 mb-8"
        >
          <p className="font-mono text-lg md:text-xl text-cyber-dim">
            <span className="text-cyber-cyan">$</span> echo $ROLE
          </p>
          <p className="font-display text-2xl md:text-3xl text-gradient-cyber font-semibold mt-2">
            DATA ANALYST
          </p>
        </motion.div>

        {/* Terminal-style subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={bootComplete ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="relative z-10 mb-10"
        >
          <p className="font-mono text-sm text-cyber-dim max-w-lg mx-auto">
            <span className="text-cyber-green">▶</span> Transforming raw data into actionable insights
            <br />
            <span className="text-cyber-green">▶</span> SQL · Python · Power BI · Excel
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={bootComplete ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group relative px-8 py-3 font-mono text-sm border border-cyber-cyan text-cyber-cyan rounded
                       hover:bg-cyber-cyan hover:text-cyber-bg transition-all duration-300
                       shadow-neon-cyan hover:shadow-[0_0_15px_#00fff0,0_0_30px_#00fff044]"
          >
            <span className="relative z-10">./view_projects.sh</span>
          </a>
          <a
            href="#contact"
            className="group px-8 py-3 font-mono text-sm border border-cyber-dim text-cyber-dim rounded
                       hover:border-cyber-magenta hover:text-cyber-magenta transition-all duration-300"
          >
            ./connect.sh
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={bootComplete ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] font-mono text-cyber-dim tracking-widest">SCROLL</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-cyber-cyan to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function GlobeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      const size = Math.min(window.innerWidth * 0.6, 500);
      canvas.width = size;
      canvas.height = size;
    };
    resize();
    window.addEventListener('resize', resize);

    let rotation = 0;

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.35;

      // Draw wireframe globe
      ctx.strokeStyle = 'rgba(0, 255, 240, 0.15)';
      ctx.lineWidth = 0.5;

      // Latitude lines
      for (let i = -4; i <= 4; i++) {
        const latRadius = radius * Math.cos((i * Math.PI) / 9);
        const y = cy + radius * Math.sin((i * Math.PI) / 9);

        ctx.beginPath();
        ctx.ellipse(cx, y, latRadius, latRadius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Longitude lines
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI) / 6 + rotation;
        const xRadius = radius * Math.abs(Math.cos(angle));
        const xOffset = radius * Math.sin(angle) * 0.3;

        ctx.beginPath();
        ctx.ellipse(cx + xOffset, cy, xRadius * 0.3, radius, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Data points
      for (let i = 0; i < 30; i++) {
        const theta = (i / 30) * Math.PI * 2 + rotation;
        const phi = Math.random() * Math.PI;
        const x = cx + radius * Math.sin(phi) * Math.cos(theta);
        const y = cy + radius * Math.cos(phi);
        const z = Math.sin(phi) * Math.sin(theta);

        if (z > 0) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = i % 3 === 0 ? 'rgba(0, 255, 240, 0.6)' : i % 3 === 1 ? 'rgba(255, 0, 255, 0.6)' : 'rgba(57, 255, 20, 0.6)';
          ctx.fill();
        }
      }

      rotation += 0.003;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="opacity-40" />;
}
