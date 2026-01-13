import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tool } from "@/lib/types";
import { formatCurrencyCompact } from "@/lib/utils";

interface FeaturedToolWidgetProps {
  tool: Tool;
}

export function FeaturedToolWidget({ tool }: FeaturedToolWidgetProps) {
  const priceInCents = tool.price * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <Sparkles className="size-4 text-primary" />
          Featured Tool
        </h3>
      </div>

      <Card className="overflow-hidden border-0 shadow-sm bg-[var(--gradient-purple)]">
        <CardContent className="p-4">
          {/* Illustration placeholder */}
          <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
            <div className="text-4xl">
              {tool.category === "Productivity" ? "📊" : "🔍"}
            </div>
          </div>

          {/* Tool info */}
          <Badge variant="secondary" className="mb-2 bg-white/80">
            {tool.category}
          </Badge>
          <h4 className="font-semibold text-foreground mb-1">{tool.name}</h4>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-4">
            {tool.shortDescription}
          </p>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">
              {formatCurrencyCompact(priceInCents)}
            </span>
            <Button size="sm" asChild>
              <Link href={`/tools/${tool.id}`}>Get Access</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
