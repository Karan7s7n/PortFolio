import { useInView } from "react-intersection-observer";
import { ExternalLink, Award, BookOpen } from "lucide-react";

export const EdSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const educationItems = [
    {
      icon: BookOpen,
      label: "Bachelor of Computer Applications (BCA)",
      institution: "G.G.S.I.P University",
      year: "2023 - 2026",
      link: "https://www.ggsipu.ac.in/"
    },
    {
      icon: Award,
      label: "Python (Basic) Certification",
      institution: "HackerRank",
      year: "2025",
      link: "https://www.hackerrank.com/certificates/336aafa93ac1"
    },
    {
      icon: Award,
      label: "JAVA (Basic)Certification",
      institution: "HackerRank",
      year: "2025",
      link: "https://www.hackerrank.com/certificates/6c13ea88be69"
    },
    {
      icon: Award,
      label: "5 Star IN JAVA",
      institution: "HackerRank",
      year: "2025",
      link: "https://www.hackerrank.com/profile/karansinghn_07"
    }
  ];

  return (
    <section id="education" ref={ref} className="py-20 px-6 bg-muted/10">
      <div className="container mx-auto">
        <div className={`text-center space-y-12 ${inView ? "fade-in visible" : "fade-in"}`}>
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              My <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Education & Certifications</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/70 mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here's an overview of my educational background.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {educationItems.map((item, index) => (
              <div
                key={item.label}
                className={`portfolio-card group ${inView ? "fade-in visible" : "fade-in"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block space-y-4 text-center"
                >
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.institution}</p>
                    <p className="text-xs text-muted-foreground">{item.year}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 mx-auto text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
