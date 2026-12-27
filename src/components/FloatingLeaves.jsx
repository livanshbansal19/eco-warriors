const LEAVES = [
  { top: '14%', left: '6%', size: 28, delay: '0s', duration: '9s', rotate: '18deg', opacity: 0.35 },
  { top: '26%', right: '8%', size: 34, delay: '1.8s', duration: '11s', rotate: '-25deg', opacity: 0.3 },
  { top: '62%', left: '12%', size: 22, delay: '3.2s', duration: '8.5s', rotate: '45deg', opacity: 0.25 },
  { top: '48%', right: '14%', size: 24, delay: '0.9s', duration: '10s', rotate: '-10deg', opacity: 0.28 },
  { top: '76%', right: '6%', size: 30, delay: '2.4s', duration: '12s', rotate: '30deg', opacity: 0.22 },
];

export default function FloatingLeaves() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {LEAVES.map((leaf, idx) => (
        <svg
          key={idx}
          viewBox="0 0 32 32"
          fill="none"
          className="absolute animate-float-leaf"
          style={{
            top: leaf.top,
            left: leaf.left,
            right: leaf.right,
            width: leaf.size,
            height: leaf.size,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
            opacity: leaf.opacity,
          }}
        >
          <path
            d="M27 5C15 5 6 12 6 24C6 25.5 6.4 26.5 6.8 27.2C8.2 26.9 9.5 26.6 11 26.6C22 26.6 28.5 17 27 5Z"
            fill="#A7DFB3"
            transform={`rotate(${leaf.rotate.replace('deg', '')} 16 16)`}
          />
          <path
            d="M27 5C19 10 12 17 7 27"
            stroke="#123D2A"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.55"
            transform={`rotate(${leaf.rotate.replace('deg', '')} 16 16)`}
          />
        </svg>
      ))}
    </div>
  );
}
