import { ArrowUpRight, Target, Lightbulb, TrendingUp } from "lucide-react";

const ProjectSection = () => {
  const values = [
    { icon: TrendingUp, title: "提升效率", desc: "每周一次筛选归纳，节省搜索时间" },
    { icon: Target, title: "拓宽视野", desc: "跳出执行的「深井」，俯瞰行业全景" },
    { icon: Lightbulb, title: "链接价值", desc: "从执行者转变为信息「整理者」" },
  ];

  return (
    <section id="project" className="py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Project Card */}
        <div className="lg:col-span-8 card-dark rounded-3xl p-8 min-h-[500px] flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-xs uppercase tracking-widest text-white/60">PROJECT DEMO</span>
              <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-6 leading-tight">
              HR 行业周报<br />
              网页（MVP）
            </h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-white/80 leading-relaxed">
              作为身处繁琐业务中的人力资源从业者，我长期沉浸于执行性工作，缺乏系统化渠道跟踪行业动态。
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">信息过载</span>
              <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">视野固化</span>
              <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">成长断层</span>
            </div>
          </div>
        </div>

        {/* Solution Card */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="card-purple rounded-3xl p-6 flex-1 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
            <span className="text-xs uppercase tracking-widest text-foreground/60">SOLUTION</span>
            <h3 className="text-2xl font-bold text-foreground mt-4">解决方案</h3>
            <p className="mt-3 text-foreground/80 text-sm leading-relaxed">
              专注人力资源领域的「行业周报」网页产品，以最简网页版验证核心价值。
            </p>
          </div>

          <div className="card-lime rounded-3xl p-6 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
            <span className="text-xs uppercase tracking-widest text-foreground/60">MVP THINKING</span>
            <p className="text-lg font-bold text-foreground mt-4">从个人工具到团队服务</p>
            <p className="mt-2 text-foreground/70 text-sm">再到潜在同业产品</p>
          </div>
        </div>
      </div>

      {/* Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {values.map((item, index) => (
          <div
            key={index}
            className="card-gray rounded-3xl p-6 group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
          >
            <item.icon className="w-8 h-8 text-foreground/60 group-hover:text-foreground transition-colors" />
            <h4 className="text-xl font-bold text-foreground mt-4">{item.title}</h4>
            <p className="mt-2 text-foreground/70 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
