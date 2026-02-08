import { Github, ExternalLink, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer id="links" className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="card-dark rounded-3xl p-8 flex items-center justify-between group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-white/60">SOURCE CODE</span>
            <h3 className="text-2xl font-bold text-white mt-2">GitHub 仓库</h3>
            <p className="text-white/60 text-sm mt-2">查看项目源代码</p>
          </div>
          <Github className="w-12 h-12 text-white/40 group-hover:text-white transition-colors" />
        </a>

        <a
          href="https://vercel.com"
          target="_blank"
          rel="noopener noreferrer"
          className="card-lime rounded-3xl p-8 flex items-center justify-between group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/60">LIVE DEMO</span>
            <h3 className="text-2xl font-bold text-foreground mt-2">Vercel 部署</h3>
            <p className="text-foreground/60 text-sm mt-2">访问在线演示</p>
          </div>
          <ExternalLink className="w-12 h-12 text-foreground/40 group-hover:text-foreground transition-colors" />
        </a>
      </div>

      <div className="text-center mt-12 space-y-2">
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
