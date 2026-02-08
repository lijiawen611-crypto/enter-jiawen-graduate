const BUNNY_AVATAR = "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100004639/bunny_avatar_3c187dc5.png";

const HeroCard = () => {
  return (
    <section id="about" className="py-8">
      <div className="card-dark rounded-3xl p-8 md:p-10">
        <div className="flex items-center gap-4 mb-6">
          <img 
            src={BUNNY_AVATAR} 
            alt="bunny avatar"
            crossOrigin="anonymous"
            className="w-16 h-16 rounded-full object-cover border-3 border-card-purple shadow-lg"
          />
          <div>
            <span className="text-xs uppercase tracking-widest text-card-purple">ABOUT ME</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">关于我</h2>
          </div>
        </div>
        
        <div className="space-y-4 text-white/85 leading-relaxed">
          <p>
            大家好，我是一名<span className="text-card-purple font-semibold">海归研究生</span>，回国后一直在国央企深耕，拥有 <span className="text-card-lime font-semibold">10 年地产行业经验</span>，先后担任过人力和品牌专业经理。这是我在 <span className="text-card-purple font-semibold">way to AGI</span> 的 AI 编程课毕业作品。
          </p>
          
          <p>
            我与 AI 的缘分始于 2024 年初，算是较早接触的一批人，但中间因种种原因暂停学习，导致知识脱节，直到从第 2 期 <span className="text-card-lime font-semibold">way to AGI</span> 系列课程开始，才重新点燃对 AI 的热情，同时也深感焦虑 —— 明明起步很早，却感觉自己落后太多。
          </p>
          
          <p>
            我始终在<span className="text-card-purple font-semibold">不断学习、不断拥抱 AI</span>，既害怕被时代抛弃，又对新技术充满好奇与热情，是一个在焦虑与热爱中持续成长的实践者。
          </p>
          
          <div className="bg-gradient-to-r from-card-purple/30 to-card-lime/30 rounded-2xl p-4 mt-6 border border-white/10">
            <p className="text-white font-medium text-lg">
              用学习对抗焦虑，用热爱赋能成长，在 AI 浪潮中持续迭代自己！
            </p>
          </div>
          
          <p className="text-white/60 text-sm mt-4">
            坦白说，这次作品投入的时间和精力有限，成果并不完美，但社群里<span className="text-card-lime">「完成比完美更重要」</span>的理念支撑着我，让我坚持完成了从 0 到 1 的闭环。
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroCard;
