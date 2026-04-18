import Image from "next/image";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionTitle } from "@/components/ui/section-title";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionTitle
            eyebrow="Projects"
            title="Selected work built for real impact"
            subtitle="A curated set of frontend projects focused on performance, clean architecture, and polished user experiences."
          />
        </MotionWrapper>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <MotionWrapper key={project.title} delay={index * 0.08}>
              <article className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    priority={index < 2}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center gap-4 text-sm font-medium">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      Live Demo
                    </a>
                    {/* <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground hover:underline"
                    >
                      GitHub
                    </a> */}
                  </div>
                </div>
              </article>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
