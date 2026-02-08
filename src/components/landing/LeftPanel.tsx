const LeftPanel = () => {
  return (
    <div className="relative w-full h-full flex flex-col p-8">
      {/* Logo and Tagline */}
      <div className="space-y-2">
        <h1 className="text-white text-lg font-light tracking-wide">
          Atra<sup className="text-[8px] ml-0.5">TM</sup>
        </h1>
        <p className="text-white/60 text-[10px] max-w-[200px] leading-relaxed">
          Where luxury meets adventure. Explore our rental fleet and experience your dream drive.
        </p>
      </div>

      {/* Drive Wind - Centered */}
      <div className="flex-1 flex items-center justify-center">
        <h2 className="text-white text-6xl md:text-7xl lg:text-8xl font-black tracking-tight drop-shadow-lg whitespace-nowrap">
          Drive Wind
        </h2>
      </div>
    </div>
  );
};

export default LeftPanel;
