"use client";

import Link from "next/link";
import { Bookmark, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tool } from "@/lib/types";
import { cn, formatCurrencyCompact } from "@/lib/utils";

interface ToolCardV2Props {
  tool: Tool;
  index?: number;
  className?: string;
}

// More vibrant gradient styles (CSS variables)
const gradientVars = [
  "var(--gradient-purple-vivid)",
  "var(--gradient-pink-vivid)",
  "var(--gradient-blue-vivid)",
  "var(--gradient-teal-vivid)",
];

// Category patterns (abstract shapes instead of emoji)
const categoryPatterns: Record<string, React.ReactNode> = {
  Productivity: (
    <div className="relative">
      <div className="size-16 rounded-xl bg-white/20 rotate-12" />
      <div className="absolute top-2 left-2 size-12 rounded-lg bg-white/15 -rotate-6" />
      <div className="absolute top-4 left-4 size-8 rounded-md bg-white/10 rotate-3" />
    </div>
  ),
  SEO: (
    <div className="relative">
      <div className="size-14 rounded-full bg-white/20" />
      <div className="absolute -top-1 -right-1 size-8 rounded-full bg-white/15" />
      <div className="absolute -bottom-2 -left-2 size-10 rounded-full bg-white/10" />
    </div>
  ),
  Marketing: (
    <div className="relative">
      <div className="w-16 h-12 rounded-lg bg-white/20 skew-x-6" />
      <div className="absolute top-1 left-1 w-12 h-8 rounded-md bg-white/15 -skew-x-3" />
    </div>
  ),
  Analytics: (
    <div className="flex gap-1 items-end">
      <div className="w-3 h-8 rounded-t bg-white/25" />
      <div className="w-3 h-12 rounded-t bg-white/20" />
      <div className="w-3 h-6 rounded-t bg-white/15" />
      <div className="w-3 h-10 rounded-t bg-white/20" />
    </div>
  ),
  Development: (
    <div className="relative">
      <div className="size-12 rounded-lg bg-white/20 rotate-45" />
      <div className="absolute top-0 left-0 size-12 rounded-lg bg-white/15" />
    </div>
  ),
};

const defaultPattern = (
  <div className="relative">
    <div className="size-14 rounded-xl bg-white/20 rotate-6" />
    <div className="absolute top-2 left-2 size-10 rounded-lg bg-white/15 -rotate-12" />
  </div>
);

export function ToolCardV2({ tool, index = 0, className }: ToolCardV2Props) {
  const gradientStyle = gradientVars[index % gradientVars.length];
  const pattern = categoryPatterns[tool.category] || defaultPattern;
  const priceInCents = tool.price * 100;

  return (
    <Link href={`/tools/${tool.id}`} className={cn("block group", className)}>
      <Card
        className={cn(
          "overflow-hidden border-0 transition-all duration-300",
          "shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]",
          "hover:-translate-y-1 hover:scale-[1.02]",
          "opacity-0 animate-fade-in-up"
        )}
      >
        {/* Image area with gradient background */}
        <div className="relative h-44" style={{ background: gradientStyle }}>
          {/* Action buttons */}
          <div className="absolute top-3 right-3 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity z-10">
            <Button
              variant="secondary"
              size="icon"
              className="size-8 bg-white/90 hover:bg-white shadow-sm"
              onClick={(e) => e.preventDefault()}
            >
              <Bookmark className="size-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="size-8 bg-white/90 hover:bg-white shadow-sm"
              onClick={(e) => e.preventDefault()}
            >
              <Heart className="size-4" />
            </Button>
          </div>

          {/* Abstract pattern */}
          <div className="absolute inset-0 flex items-center justify-center">
            {pattern}
          </div>

          {/* Category badge */}
          <Badge className="absolute bottom-3 left-3 bg-white/95 text-foreground hover:bg-white shadow-sm">
            {tool.category}
          </Badge>

          {/* Price badge */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
            <div className="bg-[var(--accent-gold)] text-foreground font-bold text-sm px-3 py-1 rounded-full shadow-sm">
              {formatCurrencyCompact(priceInCents)}
            </div>
          </div>
        </div>

        {/* Content */}
        <CardContent className="p-4">
          <h3 className="font-semibold text-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {tool.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {tool.shortDescription}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
