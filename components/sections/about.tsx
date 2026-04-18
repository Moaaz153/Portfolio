import { Container } from "@/components/ui/container";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionTitle } from "@/components/ui/section-title";
import Image from "next/image";
import  MyPhoto from "../../public/projects/Moaaz.jpg"

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionTitle
            eyebrow="About Me"
            title=""
          />
          <div className="mt-10 flex flex-col items-center gap-8 sm:flex-row">
            <div>
              <Image
              src={MyPhoto}
              alt="Moaaz Mohamed"
              width={230}
              height={230}
              className="object-cover rounded-full"     
            />
            </div>
            <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              I'm a junior frontend developer with +6 months experience and a final-year Computer Science student who enjoys turning ideas into clean, functional, and user-friendly interfaces.
              Over the past few years, I've built a strong foundation in React, Next.js, TypeScript, and modern front-end tools, and I had the opportunity to gain hands-on experience working remotely with a team based in the US, which helped me improve both my technical and communication skills.
              I'm constantly learning and exploring new technologies to create better digital experiences. I love collaborating with others, solving real-world problems, and delivering polished, high-quality work.
              Always open to learning, improving, and building meaningful projects.
            </p>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
