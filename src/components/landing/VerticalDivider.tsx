import { ChevronLeft, ChevronRight } from "lucide-react";

interface VerticalDividerProps {
  position: number; // percentage 0-100
  isActive: boolean;
  onToggle: () => void;
}

const VerticalDivider = ({ position, isActive, onToggle }: VerticalDividerProps) => {
  return (
    <div 
      className="absolute top-0 bottom-0 z-30 flex items-center justify-center max-md:hidden pointer-events-none"
      style={{ 
        left: `${position}%`, 
        transform: 'translateX(-50%)',
      }}
    >
      {/* Vertical line - thicker */}
      <div className="absolute top-0 bottom-0 w-[3px] bg-atra-neon shadow-[0_0_12px_hsl(142,90%,50%)]" />
      
      {/* Toggle button with <> arrows */}
      <div 
        className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-atra-neon cursor-pointer shadow-[0_0_20px_hsl(142,90%,50%)] hover:scale-110 transition-transform select-none pointer-events-auto ${isActive ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent' : ''}`}
        onClick={onToggle}
      >
        <ChevronLeft className="w-4 h-4 text-black -mr-1" strokeWidth={2.5} />
        <ChevronRight className="w-4 h-4 text-black -ml-1" strokeWidth={2.5} />
      </div>
    </div>
  );
};

export default VerticalDivider;
