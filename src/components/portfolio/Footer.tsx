import { MessageCircle, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer id="links" className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="card-dark rounded-3xl p-6 flex items-center justify-between group transition-all duration-300 hover:scale-[1.02]">
          <div>
            <span className="text-xs uppercase tracking-widest text-card-purple">WECHAT</span>
            <h3 className="text-xl font-bold text-white mt-2">微信</h3>
            <p className="text-white/70 mt-1">13896181692</p>
          </div>
          <MessageCircle className="w-10 h-10 text-card-purple" />
        </div>

        <div className="card-lime rounded-3xl p-6 flex items-center justify-between group transition-all duration-300 hover:scale-[1.02]">
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/60">EMAIL</span>
            <h3 className="text-xl font-bold text-foreground mt-2">邮箱</h3>
            <p className="text-foreground/70 mt-1">lijiawen611@gmail.com</p>
          </div>
          <Mail className="w-10 h-10 text-foreground/60" />
        </div>
      </div>

      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <span className="text-muted-foreground text-sm">Made with</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          <span className="text-muted-foreground text-sm">by jiawen</span>
        </div>
        <p className="text-muted-foreground text-xs">
          AI 编程课毕业作品 © 2026
        </p>
      </div>
    </footer>
  );
};

export default Footer;
