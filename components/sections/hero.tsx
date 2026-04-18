"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faSquareLinkedin } from '@fortawesome/free-brands-svg-icons'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Frontend Developer
          </p>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Moaaz Mohamed
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            I build fast, accessible, and visually polished web experiences with
            React, Next.js, and TypeScript to help products grow and users stay
            engaged.
          </p>
          <ul className="mt-4 text-sm text-muted flex items-center justify-center gap-6">
            <li>
              {/* GitHub:{" "} */}
              <a
                href="https://github.com/Moaaz153"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground hover:underline hover:text-foreground/80 duration-500"
              >
                <FontAwesomeIcon icon={faGithub} className="text-4xl" />
              </a>
            </li>
            <li>
              {/* LinkedIn:{" "} */}
              <a
                href="https://www.linkedin.com/in/moaaz-mohamed-01193a253/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground hover:underline hover:text-blue-500 duration-500"
              >
                <FontAwesomeIcon icon={faSquareLinkedin} className="text-4xl" />
              </a>
            </li>
          </ul>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-w-40 items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:-translate-y-0.5 hover:opacity-90"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex min-w-40 items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition hover:-translate-y-0.5 hover:shadow-sm"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
