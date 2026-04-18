import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex items-center justify-between py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} Moaaz Mohamed</p>
        <p>Built with Next.js, TypeScript, Tailwind CSS</p>
      </Container>
    </footer>
  );
}
