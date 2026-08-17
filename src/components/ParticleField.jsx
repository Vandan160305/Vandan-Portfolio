import { useEffect, useRef } from 'react';

const CODE_SNIPPETS = [
  'SELECT * FROM data',
  'df.describe()',
  'pip install pandas',
  'git commit -m "init"',
  'CREATE TABLE portfolio',
  'import numpy as np',
  'plt.figure(figsize=(10,6))',
  'Power BI Dashboard',
  'DAX = SUM(table[col])',
  'WHERE salary > 50000',
  'GROUP BY category',
  'JOIN orders ON users.id',
  'fig, ax = plt.subplots()',
  'model.fit(X_train, y_train)',
  'pd.read_csv("data.csv")',
  'pivot_table(values="sales")',
  'VLOOKUP(A1,Sheet2!A:B,2,0)',
  'macro recorder enabled',
  'git push origin main',
  'python -m venv env',
];

export default function ParticleField({ count = 40, className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = [];

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      const snippet = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];

      particle.className = 'absolute text-[10px] text-cyber-cyan/20 font-mono whitespace-nowrap pointer-events-none select-none';
      particle.textContent = snippet;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;

      container.appendChild(particle);
      particles.push({
        el: particle,
        x: Math.random() * 100,
        y: Math.random() * 100,
        speedX: (Math.random() - 0.5) * 0.1,
        speedY: (Math.random() - 0.5) * 0.1,
      });
    }

    let animId;
    const animate = () => {
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < -10) p.x = 110;
        if (p.x > 110) p.x = -10;
        if (p.y < -10) p.y = 110;
        if (p.y > 110) p.y = -10;

        p.el.style.left = `${p.x}%`;
        p.el.style.top = `${p.y}%`;
      });
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      particles.forEach((p) => p.el.remove());
    };
  }, [count]);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} />
  );
}
