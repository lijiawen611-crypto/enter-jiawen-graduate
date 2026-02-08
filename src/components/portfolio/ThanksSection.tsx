import { useState, useEffect, useCallback, useMemo } from "react";
import { Heart } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  angle: number;
  velocity: number;
  life: number;
}

const ThanksSection = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isHovered, setIsHovered] = useState(false);

  const colors = useMemo(() => ["#ef4444", "#f97316", "#eab308", "#ec4899", "#a855f7"], []);

  const createFirework = useCallback((x: number, y: number) => {
    const newParticles: Particle[] = [];
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: Date.now() + i,
        x,
        y,
        color: colors[Math.floor(Math.random() * colors.length)],
        angle: (360 / particleCount) * i,
        velocity: 2 + Math.random() * 3,
        life: 1,
      });
    }

    setParticles((prev) => [...prev, ...newParticles]);
  }, [colors]);

  useEffect(() => {
    if (particles.length === 0) return;

    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + Math.cos((p.angle * Math.PI) / 180) * p.velocity,
            y: p.y + Math.sin((p.angle * Math.PI) / 180) * p.velocity + 0.5,
            velocity: p.velocity * 0.98,
            life: p.life - 0.02,
          }))
          .filter((p) => p.life > 0)
      );
    }, 16);

    return () => clearInterval(interval);
  }, [particles.length]);

  useEffect(() => {
    if (isHovered) {
      const interval = setInterval(() => {
        const x = 100 + Math.random() * 200;
        const y = 50 + Math.random() * 100;
        createFirework(x, y);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isHovered, createFirework]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    createFirework(x, y);
  };

  return (
    <section id="thanks" className="py-16">
      <div
        className="card-purple rounded-3xl p-8 md:p-12 relative overflow-hidden cursor-pointer min-h-[400px]"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Firework Particles */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {particles.map((p) => (
            <circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={3 * p.life}
              fill={p.color}
              opacity={p.life}
            />
          ))}
        </svg>

        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Heart 
              className="w-10 h-10 text-red-500 fill-red-500 heart-beat" 
            />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              感谢
            </h2>
            <Heart 
              className="w-10 h-10 text-red-500 fill-red-500 heart-beat" 
              style={{ animationDelay: "0.3s" }}
            />
          </div>

          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="bg-white/40 rounded-3xl p-6 backdrop-blur-sm transition-all hover:bg-white/50">
              <p className="text-lg text-foreground/90 leading-relaxed">
                感谢 <span className="font-bold text-foreground">way to AGI 社区</span> 一直给大家提供免费优质的课程
              </p>
            </div>

            <div className="bg-white/40 rounded-3xl p-6 backdrop-blur-sm transition-all hover:bg-white/50">
              <p className="text-lg text-foreground/90 leading-relaxed">
                感谢<span className="font-bold text-foreground">龙龙老师</span>和他的 <span className="font-bold text-foreground">enter</span>，不仅给我们讲课，分享宝贵的经验，还给大家充值，免费体验学习
              </p>
              <div className="flex justify-center items-center gap-2 mt-4">
                <Heart className="w-6 h-6 text-red-500 fill-red-500 heart-beat" />
                <span className="text-foreground font-semibold">请受小女一拜！</span>
                <Heart 
                  className="w-6 h-6 text-red-500 fill-red-500 heart-beat" 
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
            </div>
          </div>

          <p className="text-center text-foreground/60 text-sm mt-8">
            点击或悬停卡片观看烟花效果
          </p>
        </div>
      </div>
    </section>
  );
};

export default ThanksSection;
