import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <section className="py-24">
      <Container>
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 rounded-lg bg-card" />
          <div className="h-4 w-full max-w-2xl rounded-lg bg-card" />
          <div className="h-4 w-full max-w-xl rounded-lg bg-card" />
        </div>
      </Container>
    </section>
  );
}
