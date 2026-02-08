import { useState, useCallback, useRef, useEffect } from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import VerticalDivider from "./VerticalDivider";

const CAR_IMAGE_URL = "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100003302/15f31a9398211935494d83d639d5b056_5434.jpg";

const HeroSection = () => {
  // Track divider position as percentage (0-100), default at 50%
  const [dividerPosition, setDividerPosition] = useState(50);
  const [isFollowing, setIsFollowing] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const targetPositionRef = useRef(50);

  const handleToggle = useCallback(() => {
    setIsFollowing(prev => !prev);
  }, []);

  // Smooth animation using requestAnimationFrame
  useEffect(() => {
    if (!isFollowing) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    const animate = () => {
      setDividerPosition(prev => {
        const diff = targetPositionRef.current - prev;
        // Smooth interpolation - adjust factor for responsiveness (higher = faster)
        const newPos = prev + diff * 0.25;
        // Stop animating if very close to target
        if (Math.abs(diff) < 0.1) return targetPositionRef.current;
        return newPos;
      });
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isFollowing]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!isFollowing || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    
    // Clamp between 15% and 85% for smoother edge experience
    const clampedPercentage = Math.max(15, Math.min(85, percentage));
    targetPositionRef.current = clampedPercentage;
  }, [isFollowing]);

  // Stop following when clicking elsewhere on the container
  const handleContainerClick = useCallback((e: React.MouseEvent<HTMLElement>) => {
    // Only stop if clicking on the container itself (not on the divider button)
    if (isFollowing && e.target === e.currentTarget) {
      setIsFollowing(false);
    }
  }, [isFollowing]);

  return (
    <section 
      ref={containerRef}
      className={`relative w-full h-full min-h-screen flex overflow-hidden max-md:flex-col ${isFollowing ? 'cursor-ew-resize' : ''}`}
      onMouseMove={handleMouseMove}
      onClick={handleContainerClick}
    >
      {/* Background Image - Clear (underneath) */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${CAR_IMAGE_URL}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Left Panel - Clear view area */}
      <div 
        className="relative z-10 h-full max-md:w-full max-md:min-h-[40vh]"
        style={{ width: `${dividerPosition}%` }}
      >
        <LeftPanel />
      </div>

      {/* Vertical Divider */}
      <VerticalDivider 
        position={dividerPosition} 
        isActive={isFollowing}
        onToggle={handleToggle} 
      />

      {/* Right Panel - Glassmorphism overlay with blur */}
      <div 
        className="relative z-10 h-full max-md:w-full max-md:min-h-[60vh]"
        style={{ width: `${100 - dividerPosition}%` }}
      >
        {/* Blurred background for right panel */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('${CAR_IMAGE_URL}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'blur(12px)',
            transform: 'scale(1.1)', // Prevent blur edge artifacts
          }}
        />
        {/* Glass overlay */}
        <div className="absolute inset-0 z-[1] bg-white/10 backdrop-blur-sm" />
        
        <RightPanel />
      </div>
    </section>
  );
};

export default HeroSection;
