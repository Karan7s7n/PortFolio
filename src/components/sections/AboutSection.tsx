import { useInView } from "react-intersection-observer";
import { Download } from "lucide-react";

export const AboutSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "KARAN_Resume.pdf";
    link.click();
  };

  return (
    <section id="about" ref={ref} className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div
          className={`text-center space-y-12 ${
            inView ? "fade-in visible" : "fade-in"
          }`}
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              About{" "}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Me
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/70 mx-auto rounded-full" />
          </div>

          <div className="portfolio-card max-w-3xl mx-auto">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I’m Karan Singh Negi, an aspiring Web and Application Developer
                with a strong foundation in computer science and a deep interest
                in building real-world, user-focused software solutions. I hold a
                Bachelor of Computer Applications (BCA), where I developed a
                solid understanding of programming fundamentals, data handling,
                and software development principles.
              </p>

              

              <p className="text-lg leading-relaxed text-muted-foreground">
                I have practical experience building production-style projects
                like PoliPulse, a full-stack policy management system featuring
                role-based dashboards, secure authentication, CRUD operations,
                and real-time alerts using React, TypeScript, Supabase, and
                PostgreSQL. I’ve also worked on MyFilm, a movie discovery web app
                that integrates external REST APIs, follows clean architecture,
                and emphasizes performance, scalability, and maintainability.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                My development approach focuses on clean code, reusable
                components, and user-friendly design, combined with strong
                problem-solving skills. I’m comfortable working with modern
                tools like Vite, Git, VS Code, and cloud deployments on Vercel,
                and I actively follow best practices such as environment-based
                configuration and error handling.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                I’m passionate about using technology to build meaningful
                applications and am actively seeking opportunities where I can
                grow as a developer, contribute to impactful projects, and
                continue evolving into a well-rounded software engineer.
              </p>

              <div className="pt-6 flex justify-center">
                <button
                  onClick={handleDownloadResume}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume (PDF)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
