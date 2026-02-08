import { ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";

const LearningSection = () => {
  const insights = [
    {
      title: "重新认知「基础」的重量",
      content: "前端、后端、全栈这些看似基础的概念，在动手实践时才发现门槛远超预期。"
    },
    {
      title: "完成比完美更重要",
      content: "先有最小可行产品（MVP），再通过迭代优化。精准解决核心痛点。"
    },
    {
      title: "以需求驱动产品设计",
      content: "不要为了「完整功能」而堆砌技术，而是根据真实痛点选择方案。"
    }
  ];

  const suggestions = [
    "一定要动手！眼睛看懂和亲手操作是两回事。",
    "完整听完每一节课，认真完成每一次作业。",
    "学习 AI 编程没有捷径，唯有持续实践与迭代。"
  ];

  return (
    <section id="learning" className="py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Learning Card */}
        <div className="lg:col-span-5 card-dark rounded-3xl p-8 min-h-[450px] flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-xs uppercase tracking-widest text-white/60">LEARNING REVIEW</span>
              <BookOpen className="w-5 h-5 text-white/40" />
            </div>
            <h2 className="text-3xl font-bold text-white mt-6 leading-tight">
              学习复盘
            </h2>
            <p className="text-white/60 mt-2">AI 编程课心得与建议</p>
          </div>
          
          <div className="space-y-3">
            {insights.map((item, index) => (
              <div key={index} className="bg-white/5 rounded-2xl p-4 hover:bg-white/10 transition-colors">
                <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                <p className="text-white/60 text-xs mt-1">{item.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestions Section */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="card-lime rounded-3xl p-8 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
            <div className="flex justify-between items-start">
              <span className="text-xs uppercase tracking-widest text-foreground/60">ADVICE FOR BEGINNERS</span>
              <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-foreground transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mt-4">给新伙伴的建议</h3>
            
            <div className="space-y-3 mt-6">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/30 rounded-2xl p-4">
                  <CheckCircle2 className="w-5 h-5 text-foreground/70 mt-0.5 flex-shrink-0" />
                  <p className="text-foreground/80 text-sm">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="card-purple rounded-3xl p-6 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
              <span className="text-xs uppercase tracking-widest text-foreground/60">KEY INSIGHT</span>
              <p className="text-lg font-bold text-foreground mt-4">「眼会手不会」</p>
              <p className="mt-2 text-foreground/70 text-sm">实践才是检验真理的唯一标准</p>
            </div>
            
            <div className="card-gray rounded-3xl p-6 group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
              <span className="text-xs uppercase tracking-widest text-foreground/60">GROWTH</span>
              <p className="text-lg font-bold text-foreground mt-4">从 0 到 1</p>
              <p className="mt-2 text-foreground/70 text-sm">完成闭环比追求完美更重要</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
