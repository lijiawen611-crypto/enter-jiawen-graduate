import { Card } from "@/components/ui/card";
import { User } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center p-6 md:p-12">
      <Card className="glass-panel border-none max-w-4xl w-full p-8 md:p-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <User className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              关于我
            </h2>
          </div>
          
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <p>
              我与 AI 的缘分始于 2024 年初，算是较早接触的一批人，但中间因种种原因暂停学习，导致知识脱节，直到从第 2 期 way to AGI 系列课程开始，才重新点燃对 AI 的热情，同时也深感焦虑 —— 明明起步很早，却感觉自己落后太多。
            </p>
            <p>
              我始终在<span className="font-semibold text-foreground">不断学习、不断拥抱 AI</span>，既害怕被时代抛弃，又对新技术充满好奇与热情，是一个在焦虑与热爱中持续成长的实践者。
            </p>
            <div className="mt-6 p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
              <p className="text-lg font-medium text-foreground">
                用学习对抗焦虑，用热爱赋能成长，在 AI 浪潮中持续迭代自己！
              </p>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              坦白说，这次作品投入的时间和精力有限，成果并不完美，但社群里「完成比完美更重要」的理念支撑着我，让我坚持完成了从 0 到 1 的闭环。
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default AboutSection;
