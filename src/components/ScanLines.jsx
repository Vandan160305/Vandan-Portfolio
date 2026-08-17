export default function ScanLines() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {/* CRT Scanlines */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 240, 0.03) 2px, rgba(0, 255, 240, 0.03) 4px)',
        }}
      />
      {/* Moving scan line */}
      <div
        className="absolute left-0 right-0 h-[2px] animate-scan opacity-20"
        style={{
          background: 'linear-gradient(90deg, transparent, #00fff0, transparent)',
          boxShadow: '0 0 10px #00fff0, 0 0 20px #00fff044',
        }}
      />
    </div>
  );
}
