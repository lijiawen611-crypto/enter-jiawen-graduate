import { useState } from "react";

const ArcTitle = () => {
  const nameText = "jiawen";
  const restText = "的AI编程课毕业作品";
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Calculate arc position for each letter
  const getTransform = (index: number, total: number) => {
    const angle = (index - total / 2) * 3;
    const y = Math.abs(angle) * 0.6;
    
    return {
      transform: `translateY(${y}px)`,
    };
  };

  const totalLength = nameText.length + restText.length;

  return (
    <div className="text-center py-4 select-none">
      <div className="flex justify-center items-end flex-wrap gap-0">
        {/* jiawen - 紫色 */}
        {nameText.split("").map((letter, index) => (
          <span
            key={`name-${index}`}
            className="arc-letter text-2xl md:text-4xl font-bold cursor-default"
            style={getTransform(index, totalLength)}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <span
              className={`inline-block transition-all duration-300 text-card-purple ${
                hoveredIndex === index
                  ? "scale-125 -translate-y-2 text-card-lime"
                  : hoveredIndex !== null && Math.abs(hoveredIndex - index) === 1
                  ? "scale-110 -translate-y-1"
                  : ""
              }`}
              style={{
                animation: `float ${2 + (index % 3) * 0.5}s ease-in-out infinite`,
                animationDelay: `${index * 0.08}s`,
              }}
            >
              {letter}
            </span>
          </span>
        ))}
        {/* 的AI编程课毕业作品 - 深色 */}
        {restText.split("").map((letter, index) => {
          const globalIndex = nameText.length + index;
          return (
            <span
              key={`rest-${index}`}
              className="arc-letter text-2xl md:text-4xl font-bold cursor-default"
              style={getTransform(globalIndex, totalLength)}
              onMouseEnter={() => setHoveredIndex(globalIndex)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <span
                className={`inline-block transition-all duration-300 text-foreground ${
                  hoveredIndex === globalIndex
                    ? "scale-125 -translate-y-2 text-card-purple"
                    : hoveredIndex !== null && Math.abs(hoveredIndex - globalIndex) === 1
                    ? "scale-110 -translate-y-1 text-card-lime"
                    : ""
                }`}
                style={{
                  animation: `float ${2 + (index % 3) * 0.5}s ease-in-out infinite`,
                  animationDelay: `${globalIndex * 0.08}s`,
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default ArcTitle;
