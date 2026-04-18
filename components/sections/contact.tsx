import { Container } from "@/components/ui/container";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { SectionTitle } from "@/components/ui/section-title";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faSquareLinkedin } from '@fortawesome/free-brands-svg-icons'

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionTitle
            eyebrow="Contact"
            title="Let's build something meaningful"
            // subtitle="I'm open to frontend roles and collaborations. Feel free to reach out if you have any opportunities or just want to connect!"
          />

          <div className=" rounded-2xl border border-border text-center bg-card p-6 sm:p-8 ">
            <div>
              <h3 className="text-[16px] font-semibold text-foreground">I'm open to frontend roles opportunities If you know any positions available or just want to connect feel free to reach me at <a
                    href="mailto:mmoaaz153@gmail.com"
                    className="font-medium text-blue-400 hover:underline"
                  >
                    mmoaaz153@gmail.com
                  </a>.</h3>
              {/* <ul className="mt-4 space-y-2 text-sm text-muted">
                <li>
                  Email:{" "}
                  <a
                    href="mailto:mmoaaz153@gmail.com"
                    className="font-medium text-foreground hover:underline"
                  >
                    mmoaaz153@gmail.com
                  </a>
                </li>
                <li>
                  GitHub:{" "}
                  <a
                    href="https://github.com/Moaaz153"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-foreground hover:underline"
                  >
                    <FontAwesomeIcon icon={faGithub} className="text-xl" />
                  </a>
                </li>
                <li>
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/in/moaaz-mohamed-01193a253/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-foreground hover:underline"
                  >
                    <FontAwesomeIcon icon={faSquareLinkedin} className="text-xl" />
                  </a>
                </li>
              </ul> */}
            </div>

            {/* <form className="space-y-3" action="#">
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent"
              />
              <textarea
                placeholder="Your message"
                rows={4}
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:opacity-90"
              >
                Send Message
              </button>
            </form> */}
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
