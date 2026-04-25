export default function ArchSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Mughal style ornamental arch outline */}
      <path
        d="M20 300 L 20 150 C 20 100, 50 80, 100 20 C 150 80, 180 100, 180 150 L 180 300"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M40 300 L 40 160 C 40 120, 60 100, 100 40 C 140 100, 160 120, 160 160 L 160 300"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        strokeDasharray="4 4"
      />
      {/* Decorative top elements */}
      <circle cx="100" cy="10" r="4" fill="currentColor" />
      <path d="M100 14 L 100 20" stroke="currentColor" strokeWidth="2" />
      
      {/* Side pillars detailing */}
      <path d="M10 280 L 30 280 M 10 150 L 30 150" stroke="currentColor" strokeWidth="2" />
      <path d="M170 280 L 190 280 M 170 150 L 190 150" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
