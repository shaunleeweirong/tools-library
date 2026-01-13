import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="py-20 px-4 text-center bg-gradient-to-b from-background to-muted">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Professional-grade tools at affordable prices
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Boost your productivity and grow your revenue with our curated collection
          of tools for businesses and individuals. One-time payment, lifetime access.
        </p>
        <Button size="lg" asChild>
          <a href="#tools">Browse Tools</a>
        </Button>
      </div>
    </section>
  );
}
