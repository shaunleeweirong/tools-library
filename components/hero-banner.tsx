import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl animate-gradient mb-6 md:mb-8"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Animated background shapes - ambient only */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating circles - blurred ambient background */}
        <div className="absolute top-8 left-8 size-24 rounded-full bg-white/25 blur-xl animate-float" />
        <div
          className="absolute bottom-12 right-16 size-36 rounded-full bg-white/20 blur-xl animate-float-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/4 size-20 rounded-full bg-white/15 blur-lg animate-float"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="absolute top-16 right-1/3 size-28 rounded-full bg-white/20 blur-xl animate-float-fast"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/4 left-16 size-16 rounded-full bg-[var(--accent-gold)]/20 blur-lg animate-float-slow"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute bottom-20 right-1/4 size-40 rounded-full bg-white/10 blur-2xl animate-float-slow"
          style={{ animationDelay: "2.5s" }}
        />

        {/* Decorative dots - corners only */}
        <div className="absolute top-6 left-6 size-2.5 rounded-full bg-[var(--accent-gold)] animate-pulse-dot" />
        <div
          className="absolute top-10 left-14 size-2 rounded-full bg-[var(--accent-gold)]/80 animate-pulse-dot"
          style={{ animationDelay: "0.3s" }}
        />
        <div
          className="absolute bottom-8 right-8 size-2.5 rounded-full bg-white/80 animate-pulse-dot"
          style={{ animationDelay: "0.9s" }}
        />
        <div
          className="absolute bottom-14 right-16 size-2 rounded-full bg-white/60 animate-pulse-dot"
          style={{ animationDelay: "1.2s" }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative flex flex-col md:flex-row items-center justify-between p-6 sm:p-8 md:p-12 gap-8">
        {/* Left: Geometric shape decoration */}
        <div className="hidden lg:flex items-center justify-center w-48">
          <div className="relative">
            <div className="size-36 rounded-2xl bg-white/20 backdrop-blur-sm rotate-12 animate-float" />
            <div
              className="absolute inset-0 size-36 rounded-2xl bg-white/15 -rotate-6 animate-float-slow"
              style={{ animationDelay: "1s" }}
            />
            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-14 text-white animate-shimmer" />
          </div>
        </div>

        {/* Center: Main content */}
        <div className="flex-1 text-center max-w-xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Professional Tools.
            <br />
            <span className="text-white/90">One-Time Price.</span>
          </h1>
          <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">
            Premium productivity tools without subscription fees. Pay once, own
            forever.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold gap-2 px-6"
              asChild
            >
              <Link href="#tools">
                Browse Tools
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Right: Abstract shapes */}
        <div className="hidden lg:flex items-center justify-center w-48">
          <div className="relative">
            <div
              className="size-32 rounded-full bg-[var(--accent-gold)]/35 backdrop-blur-sm animate-float"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="absolute -bottom-6 -left-6 size-24 rounded-xl bg-white/20 backdrop-blur-sm rotate-45 animate-float-slow"
              style={{ animationDelay: "1.5s" }}
            />
            <Sparkles
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-10 text-white/80 animate-shimmer"
              style={{ animationDelay: "0.3s" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
