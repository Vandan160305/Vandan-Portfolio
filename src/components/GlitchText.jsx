import { useEffect, useRef } from 'react';

export default function GlitchText({ text, className = '', as: Tag = 'span' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseEnter = () => {
      el.classList.add('glitch-active');
    };
    const handleMouseLeave = () => {
      el.classList.remove('glitch-active');
    };

    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`glitch-container relative inline-block ${className}`}
      data-text={text}
    >
      {text}
      <style>{`
        .glitch-container {
          position: relative;
        }
        .glitch-container::before,
        .glitch-container::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          transition: opacity 0.1s;
        }
        .glitch-container::before {
          color: #00fff0;
          z-index: -1;
        }
        .glitch-container::after {
          color: #ff00ff;
          z-index: -1;
        }
        .glitch-active::before {
          opacity: 0.8;
          animation: glitch-1 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite;
        }
        .glitch-active::after {
          opacity: 0.8;
          animation: glitch-2 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) reverse both infinite;
        }
      `}</style>
    </Tag>
  );
}
