export default function BotanicalSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Decorative Botanical element in deep teal section */}
      {/* Main stem */}
      <path
        d="M100 200 Q 90 150 100 100 Q 110 50 100 0"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      {/* Leaves/Lotus petals on right */}
      <path
        d="M100 150 Q 150 140 160 100 Q 130 110 100 130"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M100 100 Q 160 80 180 40 Q 140 60 100 80"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Leaves/Lotus petals on left */}
      <path
        d="M100 170 Q 50 160 40 120 Q 70 130 100 150"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M100 120 Q 40 100 20 60 Q 60 80 100 100"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Top flower/bud */}
      <path
        d="M100 0 C 120 20, 130 50, 100 50 C 70 50, 80 20, 100 0 Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.2"
      />
      {/* Inner petals */}
      <path
        d="M100 10 Q 110 30 100 50 Q 90 30 100 10 Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
