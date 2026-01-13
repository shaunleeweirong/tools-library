import Link from "next/link";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tool } from "@/lib/types";

interface BestSellersWidgetProps {
  tools: Tool[];
}

export function BestSellersWidget({ tools }: BestSellersWidgetProps) {
  // Simulated ratings for demo
  const ratings = [4.5, 4.0, 4.5, 4.0, 3.5];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Best Sellers</h3>
        <Link
          href="/"
          className="text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="space-y-3">
        {tools.map((tool, index) => (
          <div
            key={tool.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            {/* Thumbnail */}
            <div className="size-12 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
              <span className="text-lg">
                {tool.category === "Productivity" ? "📊" : "🔍"}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{tool.name}</p>
              <div className="flex items-center gap-1">
                <Star className="size-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-muted-foreground">
                  {ratings[index] || 4.0}
                </span>
              </div>
            </div>

            {/* CTA */}
            <Button variant="outline" size="sm" className="shrink-0" asChild>
              <Link href={`/tools/${tool.id}`}>Order</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
