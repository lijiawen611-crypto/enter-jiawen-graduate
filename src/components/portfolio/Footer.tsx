import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="w-full py-12 px-6 bg-primary/5 border-t border-primary/10">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-6">
          <Button
            variant="outline"
            size="lg"
            className="gap-2 hover:bg-primary/10"
            asChild
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
              GitHub 仓库
            </a>
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            className="gap-2 hover:bg-primary/10"
            asChild
          >
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-5 h-5" />
              Vercel 部署
            </a>
          </Button>
        </div>
        
        <div className="text-center text-sm text-muted-foreground">
          <p>AI 编程课毕业作品 © 2026</p>
          <p className="mt-2">用学习对抗焦虑，用热爱赋能成长</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
