import { BookOpen, CheckCircle2 } from "lucide-react";

const LearningSection = () => {
  const insights = [
    {
      title: "重新认知「基础」的重量",
      content: "我曾以为 AI 编程是做贪吃蛇、俄罗斯方块那样简单的小游戏，这次课程却让我明白：前端、后端、全栈这些看似基础的概念，在动手实践时才发现门槛远超预期。从部署网页到打通 GitHub 与 Vercel，每一步都充满挑战，也让我深刻体会到「眼会手不会」的差距。"
    },
    {
      title: "完成比完美更重要",
      content: "最初我总想把个人网页设计得尽善尽美，却在细节中消耗大量时间。云舒老师的话点醒了我：先有最小可行产品（MVP），再通过迭代优化。学会给产品「减负」，不追求大而全，而是精准解决核心痛点，这是我最大的思维突破。"
    },
    {
      title: "以需求驱动产品设计",
      content: "不要为了「完整功能」而堆砌技术，而是根据真实痛点选择方案。很多时候，一个前端网页就能解决问题，无需复杂的后端和数据库配置。这种「以终为始」的思维，让我在产品设计中更聚焦、更高效。"
    }
  ];

  const adviceColors = [
    "text-card-purple",
    "text-card-lime", 
    "text-rose-400"
  ];

  return (
    <section id="learning" className="py-8">
      {/* Title */}
      <div className="card-dark rounded-3xl p-8 md:p-10 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-card-purple" />
          <span className="text-xs uppercase tracking-widest text-card-lime">LEARNING REVIEW</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          学习复盘：AI 编程课心得与建议
        </h2>
      </div>

      {/* 心得体会 */}
      <div className="space-y-4 mb-4">
        {insights.map((item, index) => (
          <div key={index} className={`rounded-3xl p-6 ${index === 0 ? 'card-purple' : index === 1 ? 'card-lime' : 'card-gray'}`}>
            <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-foreground' : index === 1 ? 'bg-foreground' : 'bg-card-purple'}`} />
              {item.title}
            </h3>
            <p className="text-foreground/80 leading-relaxed">{item.content}</p>
          </div>
        ))}
      </div>

      {/* 给新伙伴的建议 */}
      <div className="card-dark rounded-3xl p-8">
        <h3 className="text-xl font-bold text-white mb-4">给新伙伴的建议</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
            <CheckCircle2 className={`w-5 h-5 ${adviceColors[0]} mt-0.5 flex-shrink-0`} />
            <p className="text-white/85">一定要动手！眼睛看懂和亲手操作是两回事。</p>
          </div>
          <div className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
            <CheckCircle2 className={`w-5 h-5 ${adviceColors[1]} mt-0.5 flex-shrink-0`} />
            <p className="text-white/85">完整听完每一节课，认真完成每一次作业，才能真正把知识转化为能力。</p>
          </div>
          <div className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
            <CheckCircle2 className={`w-5 h-5 ${adviceColors[2]} mt-0.5 flex-shrink-0`} />
            <p className="text-white/85">学习 AI 编程没有捷径，唯有持续实践与迭代。</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
