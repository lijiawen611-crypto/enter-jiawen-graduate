import { Card } from "@/components/ui/card";

const HeroCard = () => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center p-6 md:p-12">
      <Card className="glass-panel border-none max-w-4xl w-full p-8 md:p-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              AI 编程课毕业作品
            </h1>
            <p className="text-xl text-muted-foreground">个人名片</p>
          </div>
          
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-primary/50 rounded-full" />
          
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <p className="text-lg">
              大家好，我是一名<span className="font-semibold text-foreground">海归研究生</span>，回国后一直在国央企深耕，拥有 <span className="font-semibold text-foreground">10 年地产行业经验</span>，先后担任过人力和品牌专业经理。
            </p>
            <p className="text-lg">
              这是我在<span className="font-semibold text-foreground">way to AGI</span>的 AI 编程课毕业作品。
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default HeroCard;
