import { Hand, Star } from 'lucide-react';

export function ClapIcon({ 
  size = 24, 
  className = "", 
  color,
  strokeWidth = 1
}: { 
  size?: number, 
  className?: string, 
  color?: string,
  strokeWidth?: number | string
}) {
  const numSize = size;
  // If strokeWidth is exactly 2 (default inactive in nav), we lower opacity to blend in.
  const isInactive = strokeWidth === 2 && size < 30;
  
  return (
    <div 
      className={`relative flex items-center justify-center ${className} ${isInactive ? 'grayscale-[0.5] opacity-60' : 'drop-shadow-sm'}`} 
      style={{ width: numSize, height: numSize, color }}
    >
      {/* Left Hand: Flat Green */}
      <Hand 
        size={numSize * 0.6} 
        fill="#53A470"
        strokeWidth={0} 
        className="absolute left-[-5%] bottom-0 transform rotate-[25deg] -scale-x-100" 
      />
      {/* Center Star: Flat Yellow, positioned higher */}
      <Star 
        size={numSize * 0.45} 
        fill="#FACC15" 
        strokeWidth={0}
        className="absolute top-[-15%] left-1/2 -translate-x-1/2 z-10" 
      />
      {/* Right Hand: Flat Red-Orange */}
      <Hand 
        size={numSize * 0.6} 
        fill="#E97666" 
        strokeWidth={0} 
        className="absolute right-[-5%] bottom-0 transform -rotate-[25deg]" 
      />
    </div>
  );
}
