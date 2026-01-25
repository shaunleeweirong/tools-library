import { Sparkles, Cpu, TrendingUp, Rocket } from "lucide-react";

export const metadata = {
  title: "About | Digitalee",
  description: "Digitalee - Digital and AI consultancy building tools to automate operations and grow your business",
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div
        className="relative overflow-hidden rounded-3xl"
        style={{ background: 'var(--gradient-hero)' }}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-8 right-12 size-32 rounded-full bg-white/20 blur-xl" />
          <div className="absolute bottom-8 left-8 size-24 rounded-full bg-white/15 blur-xl" />
        </div>

        {/* Content */}
        <div className="relative p-8 sm:p-12 text-center">
          <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-6">
            <Sparkles className="size-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Digitalee
          </h1>
          <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto">
            Digital and AI Consultancy
          </p>
        </div>
      </div>

      {/* What We Do Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">What We Do</h2>
        <p className="text-muted-foreground text-lg max-w-3xl">
          We help businesses harness the power of artificial intelligence and digital transformation
          to streamline operations, boost productivity, and accelerate growth.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pt-4">
          {/* AI Tools Card */}
          <div className="rounded-2xl border bg-card p-6 space-y-4">
            <div className="inline-flex items-center justify-center size-12 rounded-xl bg-primary/10">
              <Cpu className="size-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">AI Tools</h3>
            <p className="text-muted-foreground">
              We build custom AI tools that automate repetitive tasks and free up your team
              to focus on what matters most.
            </p>
          </div>

          {/* Productivity Card */}
          <div className="rounded-2xl border bg-card p-6 space-y-4">
            <div className="inline-flex items-center justify-center size-12 rounded-xl bg-primary/10">
              <TrendingUp className="size-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">Increased Productivity</h3>
            <p className="text-muted-foreground">
              Our solutions are designed to maximize efficiency, helping your team accomplish
              more in less time.
            </p>
          </div>

          {/* Business Growth Card */}
          <div className="rounded-2xl border bg-card p-6 space-y-4">
            <div className="inline-flex items-center justify-center size-12 rounded-xl bg-primary/10">
              <Rocket className="size-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">Business Growth</h3>
            <p className="text-muted-foreground">
              We partner with you to implement digital strategies that drive measurable
              business results and sustainable growth.
            </p>
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="rounded-2xl border bg-card/50 p-6 sm:p-8">
        <h2 className="text-xl font-bold mb-4">Why Choose Us</h2>
        <p className="text-muted-foreground leading-relaxed">
          At Digitalee, we believe that powerful AI tools should be accessible to businesses of all sizes.
          We combine deep technical expertise with a practical understanding of business operations
          to deliver solutions that make a real difference. Our tools are built to be intuitive,
          reliable, and focused on delivering value from day one.
        </p>
      </div>
    </div>
  );
}
