import { MapPin } from "lucide-react";

const WorldMap = () => {
  // Location pins positioned on major cities around the world
  const locations = [
    { name: "New York", top: "32%", left: "25%" },
    { name: "London", top: "28%", left: "47%" },
    { name: "Dubai", top: "42%", left: "60%" },
    { name: "Tokyo", top: "35%", left: "85%" },
    { name: "Sydney", top: "72%", left: "88%" },
  ];

  return (
    <div className="relative w-full max-w-[240px] aspect-[2/1]">
      {/* World map outline SVG */}
      <svg
        viewBox="0 0 200 100"
        className="w-full h-full"
        fill="none"
        stroke="white"
        strokeWidth="0.5"
        strokeOpacity="0.6"
      >
        {/* North America */}
        <path
          d="M10 25 C15 20, 25 18, 35 20 C45 22, 50 28, 55 35 C52 42, 45 48, 38 52 C30 50, 20 45, 15 38 C12 32, 10 28, 10 25Z"
          fill="none"
        />
        {/* South America */}
        <path
          d="M35 55 C40 52, 45 54, 48 58 C50 65, 48 75, 42 82 C38 85, 32 83, 30 78 C28 72, 30 62, 35 55Z"
          fill="none"
        />
        {/* Europe */}
        <path
          d="M85 22 C92 20, 100 22, 105 26 C108 30, 106 35, 100 38 C94 40, 88 38, 85 34 C82 30, 83 25, 85 22Z"
          fill="none"
        />
        {/* Africa */}
        <path
          d="M88 42 C95 40, 105 42, 110 48 C115 55, 112 68, 105 75 C98 80, 88 78, 85 70 C82 62, 84 50, 88 42Z"
          fill="none"
        />
        {/* Asia */}
        <path
          d="M110 20 C125 18, 145 22, 160 28 C170 35, 175 45, 170 55 C162 62, 145 60, 130 55 C118 50, 108 40, 108 32 C108 26, 110 22, 110 20Z"
          fill="none"
        />
        {/* Australia */}
        <path
          d="M160 65 C168 62, 178 65, 182 72 C185 78, 180 85, 172 87 C165 88, 158 84, 158 78 C158 72, 160 68, 160 65Z"
          fill="none"
        />
        {/* Greenland */}
        <ellipse cx="55" cy="12" rx="8" ry="5" fill="none" />
        {/* Japan */}
        <ellipse cx="175" cy="35" rx="3" ry="6" fill="none" />
        {/* UK */}
        <ellipse cx="82" cy="25" rx="2" ry="4" fill="none" />
      </svg>

      {/* Location pins */}
      {locations.map((loc) => (
        <div
          key={loc.name}
          className="absolute transform -translate-x-1/2 -translate-y-full group cursor-pointer"
          style={{ top: loc.top, left: loc.left }}
        >
          <MapPin className="w-3 h-3 text-white/80 fill-white/30 hover:text-atra-neon hover:fill-atra-neon/30 transition-colors" />
          <span className="absolute left-full ml-1 top-1/2 -translate-y-1/2 text-[8px] text-white/60 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            {loc.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default WorldMap;
