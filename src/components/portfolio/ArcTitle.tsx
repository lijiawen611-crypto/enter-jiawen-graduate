import { useState } from "react";

const ArcTitle = () => {
  const title = "jiawen的AI编程课毕业作品";
  const letters = title.split("");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Calculate arc position for each letter
  const getTransform = (index: number, total: number) => {
    const angle = (index - total / 2) * 3; // Spread letters in arc
    const y = Math.abs(angle) * 0.6; // Vertical offset to create arc effect
    
    return {
      transform: `translateY(${y}px)`,
    };
  };

  return (
    <div className="text-center py-4 select-none">
      <div className="flex justify-center items-end flex-wrap gap-0">
        {letters.map((letter, index) => (
          <span
            key={index}
            className="arc-letter text-2xl md:text-4xl font-bold text-foreground cursor-default"
            style={getTransform(index, letters.length)}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <span
              className={`inline-block transition-all duration-300 ${
                hoveredIndex === index
                  ? "text-card-purple scale-125 -translate-y-2"
                  : hoveredIndex !== null && Math.abs(hoveredIndex - index) === 1
                  ? "text-card-lime scale-110 -translate-y-1"
                  : ""
              }`}
              style={{
                animation: `float ${2 + (index % 3) * 0.5}s ease-in-out infinite`,
                animationDelay: `${index * 0.08}s`,
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default ArcTitle;
