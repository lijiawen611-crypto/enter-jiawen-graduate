import { Card } from "@/components/ui/card";
import { Rocket, Target, Lightbulb, TrendingUp } from "lucide-react";

const ProjectSection = () => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center p-6 md:p-12">
      <Card className="glass-panel border-none max-w-5xl w-full p-8 md:p-12">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <Rocket className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              项目路演：HR 行业周报网页（MVP）
            </h2>
          </div>
          
          {/* 场景与痛点 */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Target className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-foreground">场景与核心痛点</h3>
                <p className="text-foreground/90 leading-relaxed">
                  作为身处繁琐业务中的人力资源从业者，我长期沉浸于执行性工作，缺乏系统化渠道跟踪行业动态；而所在企业正处转型期，更需要外部视角启发内部变革。
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-foreground/80">
                      <span className="font-semibold text-foreground">信息过载与精力分散：</span>淹没于具体事务，无力高效筛选和消化散布各处的行业新闻、报告与案例。
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-foreground/80">
                      <span className="font-semibold text-foreground">视野固化与创新瓶颈：</span>长期 "埋头做事"，思维易局限于岗位传统做法，难以接触新思想、新工具，缺乏创新 "燃料"。
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-foreground/80">
                      <span className="font-semibold text-foreground">个人成长与组织需求断层：</span>个人有保持行业敏感度的需求，企业转型也需要外部参考，但缺少将二者高效结合的轻量级工具。
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 解决方案 */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-foreground">解决方案与价值</h3>
                <p className="text-foreground/90 leading-relaxed">
                  我的方案是：一个专注人力资源领域的 <span className="font-semibold text-foreground">"行业周报" 网页产品（MVP 版本）</span>。它的核心价值在于：
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-foreground">提升信息获取效率</h4>
                    </div>
                    <p className="text-sm text-foreground/80">
                      将零散信息每周一次筛选归纳，节省搜索时间；固定产出节奏，帮助形成定期了解行业的习惯。
                    </p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-foreground">拓宽个人视野与成长</h4>
                    </div>
                    <p className="text-sm text-foreground/80">
                      跳出日常执行的 "深井"，快速俯瞰行业全景与技术迭代；持续输入新案例，为工作方法优化提供外部参照。
                    </p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-foreground">链接个人价值与组织贡献</h4>
                    </div>
                    <p className="text-sm text-foreground/80">
                      从执行者转变为内部行业信息 "整理者" 和 "传播者"，为团队贡献价值；引入外部转型实践，为公司战略讨论提供具象参考。
                    </p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-foreground">符合 MVP 与产品思维</h4>
                    </div>
                    <p className="text-sm text-foreground/80">
                      从自身真实需求出发，以最简网页版验证核心价值，迭代路径清晰 —— 从个人工具到团队服务，再到潜在同业产品。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default ProjectSection;
