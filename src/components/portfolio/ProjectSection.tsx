import { Rocket, Target, Lightbulb, TrendingUp, Users, Zap } from "lucide-react";

const ProjectSection = () => {
  return (
    <section id="project" className="py-8">
      {/* Title */}
      <div className="card-dark rounded-3xl p-8 md:p-10 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <Rocket className="w-6 h-6 text-white/60" />
          <span className="text-xs uppercase tracking-widest text-white/60">PROJECT DEMO</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          项目路演：HR 行业周报网页（MVP）
        </h2>
      </div>

      {/* 场景与痛点 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className="card-purple rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-5 h-5 text-foreground/60" />
            <span className="text-xs uppercase tracking-widest text-foreground/60">PAIN POINTS</span>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4">场景与核心痛点</h3>
          <p className="text-foreground/80 leading-relaxed mb-4">
            作为身处繁琐业务中的人力资源从业者，我长期沉浸于执行性工作，缺乏系统化渠道跟踪行业动态；而所在企业正处转型期，更需要外部视角启发内部变革。
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 bg-white/30 rounded-xl p-3">
              <span className="w-2 h-2 bg-foreground/60 rounded-full mt-2 flex-shrink-0" />
              <div>
                <span className="font-semibold text-foreground">信息过载与精力分散：</span>
                <span className="text-foreground/80">淹没于具体事务，无力高效筛选和消化散布各处的行业新闻、报告与案例。</span>
              </div>
            </li>
            <li className="flex items-start gap-3 bg-white/30 rounded-xl p-3">
              <span className="w-2 h-2 bg-foreground/60 rounded-full mt-2 flex-shrink-0" />
              <div>
                <span className="font-semibold text-foreground">视野固化与创新瓶颈：</span>
                <span className="text-foreground/80">长期「埋头做事」，思维易局限于岗位传统做法，难以接触新思想、新工具，缺乏创新「燃料」。</span>
              </div>
            </li>
            <li className="flex items-start gap-3 bg-white/30 rounded-xl p-3">
              <span className="w-2 h-2 bg-foreground/60 rounded-full mt-2 flex-shrink-0" />
              <div>
                <span className="font-semibold text-foreground">个人成长与组织需求断层：</span>
                <span className="text-foreground/80">个人有保持行业敏感度的需求，企业转型也需要外部参考，但缺少将二者高效结合的轻量级工具。</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="card-lime rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-5 h-5 text-foreground/60" />
            <span className="text-xs uppercase tracking-widest text-foreground/60">SOLUTION</span>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4">解决方案与价值</h3>
          <p className="text-foreground/80 leading-relaxed mb-4">
            我的方案是：一个专注人力资源领域的<span className="font-semibold text-foreground">「行业周报」网页产品（MVP 版本）</span>。它的核心价值在于：
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white/40 rounded-xl p-3">
              <TrendingUp className="w-5 h-5 text-foreground/60 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold text-foreground">提升信息获取效率：</span>
                <span className="text-foreground/80">将零散信息每周一次筛选归纳，节省搜索时间；固定产出节奏，帮助形成定期了解行业的习惯。</span>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white/40 rounded-xl p-3">
              <Zap className="w-5 h-5 text-foreground/60 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold text-foreground">拓宽个人视野与成长：</span>
                <span className="text-foreground/80">跳出日常执行的「深井」，快速俯瞰行业全景与技术迭代；持续输入新案例，为工作方法优化提供外部参照。</span>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white/40 rounded-xl p-3">
              <Users className="w-5 h-5 text-foreground/60 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold text-foreground">链接个人价值与组织贡献：</span>
                <span className="text-foreground/80">从执行者转变为内部行业信息「整理者」和「传播者」，为团队贡献价值；引入外部转型实践，为公司战略讨论提供具象参考。</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MVP 思维 */}
      <div className="card-gray rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs uppercase tracking-widest text-foreground/60">MVP THINKING</span>
        </div>
        <p className="text-foreground/80 leading-relaxed">
          <span className="font-semibold text-foreground">符合 MVP 与产品思维：</span>
          从自身真实需求出发，以最简网页版验证核心价值，迭代路径清晰 —— 从个人工具到团队服务，再到潜在同业产品，即使无外部用户，也能作为生产力工具持续创造价值。
        </p>
      </div>
    </section>
  );
};

export default ProjectSection;
