export default function DoliSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Vintage Doli/Palanquin in folk style */}
      {/* Main box */}
      <path
        d="M50 50 L 150 50 C 160 50, 160 100, 150 100 L 50 100 C 40 100, 40 50, 50 50 Z"
        stroke="currentColor"
        strokeWidth="3"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Roof */}
      <path
        d="M40 50 C 60 20, 140 20, 160 50 Z"
        stroke="currentColor"
        strokeWidth="3"
        fill="currentColor"
        fillOpacity="0.2"
      />
      {/* Roof decoration top */}
      <circle cx="100" cy="15" r="5" fill="currentColor" />
      <path d="M100 20 L 100 25 M 95 25 L 105 25" stroke="currentColor" strokeWidth="2" />
      
      {/* Carrying poles */}
      <path d="M10 75 L 45 75 M 155 75 L 190 75" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      {/* Curtains */}
      <path
        d="M70 50 L 70 90 C 80 80, 120 80, 130 90 L 130 50"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path d="M100 50 L 100 65" stroke="currentColor" strokeWidth="2" />
      
      {/* Folk patterns on box */}
      <path d="M55 90 L 145 90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="85" cy="70" r="3" fill="currentColor" />
      <circle cx="115" cy="70" r="3" fill="currentColor" />
      
      {/* Hanging tassels */}
      <path d="M50 100 L 50 110 M 100 100 L 100 110 M 150 100 L 150 110" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="112" r="2" fill="currentColor" />
      <circle cx="100" cy="112" r="2" fill="currentColor" />
      <circle cx="150" cy="112" r="2" fill="currentColor" />
    </svg>
  );
}
