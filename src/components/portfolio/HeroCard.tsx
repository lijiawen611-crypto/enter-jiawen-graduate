import { ArrowUpRight } from "lucide-react";

const HeroCard = () => {
  return (
    <section id="about" className="pt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Card - About Me */}
        <div className="lg:col-span-7 card-dark rounded-3xl p-8 min-h-[400px] flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
          <div>
            <span className="text-xs uppercase tracking-widest text-white/60">ABOUT ME</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 leading-tight">
              大家好<br />
              我是一名海归研究生
            </h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-white/80 leading-relaxed">
              回国后一直在国央企深耕，拥有 <span className="text-white font-semibold">10 年地产行业经验</span>，先后担任过人力和品牌专业经理。这是我在 <span className="text-white font-semibold">way to AGI</span> 的 AI 编程课毕业作品。
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 group-hover:bg-white/20">
                了解更多
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* AI Journey Card */}
          <div className="card-gray rounded-3xl p-6 flex-1 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
            <div className="flex justify-between items-start">
              <span className="text-xs uppercase tracking-widest text-foreground/60">MY AI JOURNEY</span>
              <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-foreground transition-colors" />
            </div>
            <p className="mt-4 text-foreground/80 leading-relaxed">
              我与 AI 的缘分始于 2024 年初，算是较早接触的一批人，但中间因种种原因暂停学习...
            </p>
            <h3 className="text-xl font-bold text-foreground mt-4">
              从焦虑到热爱
            </h3>
          </div>

          {/* Two Small Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card-purple rounded-3xl p-6 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
              <span className="text-xs uppercase tracking-widest text-foreground/60">MINDSET</span>
              <p className="mt-3 text-sm text-foreground/80">用学习对抗焦虑</p>
              <p className="text-lg font-bold text-foreground mt-2">持续成长</p>
            </div>
            
            <div className="card-lime rounded-3xl p-6 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
              <div className="flex justify-between">
                <span className="text-xs uppercase tracking-widest text-foreground/60">MOTTO</span>
                <ArrowUpRight className="w-4 h-4 text-foreground/40" />
              </div>
              <p className="text-lg font-bold text-foreground mt-4">完成比完美更重要</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCard;
