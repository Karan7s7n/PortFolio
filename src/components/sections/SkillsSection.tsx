import { useInView } from "react-intersection-observer";
import {
  SiSwift,
  SiFlutter,
  SiReact,
  SiJavascript,
  SiFirebase,
  SiCplusplus,
  SiMysql,
  SiC,
  SiPython,
  SiHtml5,
  SiPhp,
  SiTypescript,
  SiGithub,
  SiSupabase,
  SiMongodb,
  SiPostgresql,
  SiVite
} from "react-icons/si";

import javaLogo from "@/assets/java.png";
import vscodeLogo from "@/assets/vscode.png";
import msofficeLogo from "@/assets/msoffice.png";

export const SkillsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const skills = [
    { name: "Swift", icon: <SiSwift className="w-8 h-8" /> },
    { name: "Flutter", icon: <SiFlutter className="w-8 h-8" /> },
    { name: "React.js", icon: <SiReact className="w-8 h-8" /> },
    { name: "JavaScript", icon: <SiJavascript className="w-8 h-8" /> },
    { name: "Java", icon: <img src={javaLogo} alt="Java" className="w-8 h-8" /> },
    { name: "VS Code", icon: <img src={vscodeLogo} alt="VS Code" className="w-8 h-8" /> },
    { name: "Firebase", icon: <SiFirebase className="w-8 h-8" /> },
    { name: "C++", icon: <SiCplusplus className="w-8 h-8" /> },
    { name: "DBMS", icon: <SiMysql className="w-8 h-8" /> },
    { name: "MySQL", icon: <SiMysql className="w-8 h-8" /> },
    { name: "C", icon: <SiC className="w-8 h-8" /> },
    { name: "Python", icon: <SiPython className="w-8 h-8" /> },
    { name: "Python Basics", icon: <SiPython className="w-8 h-8" /> },
    { name: "HTML", icon: <SiHtml5 className="w-8 h-8" /> },
    { name: "PHP", icon: <SiPhp className="w-8 h-8" /> },
    { name: "Microsoft Office", icon: <img src={msofficeLogo} alt="Microsoft Office" className="w-8 h-8" /> },
    { name: "TypeScript", icon: <SiTypescript className="w-8 h-8" /> },
    { name: "GitHub", icon: <SiGithub className="w-8 h-8" /> },
    { name: "Supabase", icon: <SiSupabase className="w-8 h-8" /> },
    { name: "MongoDB", icon: <SiMongodb className="w-8 h-8" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="w-8 h-8" /> },
    { name: "Vite", icon: <SiVite className="w-8 h-8" /> },
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 px-6 bg-muted/30"
    >
      <div className="container mx-auto">
        <div className={`text-center space-y-12 ${inView ? "fade-in visible" : "fade-in"}`}>
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Skills & <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Tools</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/70 mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These are the programming languages, frameworks, and tools I am familiar with.
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 justify-center mt-10">
            {skills.map((skill) => (
              <div key={skill.name} className="flex flex-col items-center space-y-2">
                <div className="text-primary">{skill.icon}</div>
                <span className="text-sm text-muted-foreground">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
