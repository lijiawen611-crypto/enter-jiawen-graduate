import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";

const ThanksSection = () => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center p-6 md:p-12">
      <Card className="glass-panel border-none max-w-4xl w-full p-8 md:p-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3 justify-center">
            <Heart className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              感谢
            </h2>
          </div>
          
          <div className="space-y-6 text-center">
            <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
              <p className="text-lg text-foreground/90 leading-relaxed">
                感谢 <span className="font-semibold text-foreground">way to AGI 社区</span> 一直给大家提供免费优质的课程；
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed mt-4">
                感谢<span className="font-semibold text-foreground">龙龙老师</span>和他的 <span className="font-semibold text-foreground">enter</span>，不仅给我们讲课，分享宝贵的经验，还给大家充值，免费体验学习，请受小女一拜！
              </p>
            </div>
            
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/20 rounded-full">
                <Heart className="w-5 h-5 text-primary fill-primary" />
                <span className="text-foreground font-medium">用热爱赋能成长</span>
                <Heart className="w-5 h-5 text-primary fill-primary" />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default ThanksSection;
