import { skillCategories } from "@/data/skills";
import { Container } from "@/components/ui/container";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionTitle } from "@/components/ui/section-title";

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionTitle
            eyebrow="Skills"
            title="Core technologies and tools"
            subtitle="A focused stack for building production-ready frontend products."
          />
        </MotionWrapper>

        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((skillGroup, index) => (
            <MotionWrapper key={skillGroup.category} delay={index * 0.1}>
              <article className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {skillGroup.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-background px-3 py-1.5 text-sm font-medium text-muted ring-1 ring-border"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
