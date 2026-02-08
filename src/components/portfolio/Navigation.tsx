import { useState, useEffect } from "react";

const BUNNY_AVATAR = "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100004639/bunny_avatar_3c187dc5.png";

const navItems = [
  { id: "about", label: "关于我" },
  { id: "project", label: "项目路演" },
  { id: "learning", label: "学习复盘" },
  { id: "thanks", label: "感谢" },
  { id: "links", label: "联系方式" },
];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;

      sections.forEach((section, index) => {
        if (section) {
          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src={BUNNY_AVATAR} 
              alt="bunny avatar"
              crossOrigin="anonymous"
              className="w-10 h-10 rounded-full object-cover border-2 border-card-purple"
            />
          </div>
          
          <div className="flex items-center gap-1 md:gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-2 md:px-3 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? "bg-card-purple text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
