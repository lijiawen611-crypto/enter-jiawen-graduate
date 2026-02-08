import { Github, ExternalLink, Heart } from "lucide-react";
const Footer = () => {
  return <footer id="links" className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        

        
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
    </footer>;
};
export default Footer;