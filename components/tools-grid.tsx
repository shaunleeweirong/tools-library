import Link from "next/link";
import { ToolCardV2 } from "@/components/tool-card-v2";
import { Tool } from "@/lib/types";

interface ToolsGridProps {
  tools: Tool[];
  title?: string;
  showViewAll?: boolean;
}

// Stagger delay classes for animation
const staggerClasses = [
  "stagger-1",
  "stagger-2",
  "stagger-3",
  "stagger-4",
  "stagger-5",
  "stagger-6",
];

export function ToolsGrid({
  tools,
  title = "Popular",
  showViewAll = true,
}: ToolsGridProps) {
  if (tools.length === 0) {
    return (
      <section id="tools">
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No tools available yet. Check back soon!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="tools">
      {/* Section header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
          {title}
        </h2>
        {showViewAll && (
          <Link
            href="/browse"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-wide"
          >
            View All
          </Link>
        )}
      </div>

      {/* Tools grid with staggered animations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {tools.map((tool, index) => (
          <ToolCardV2
            key={tool.id}
            tool={tool}
            index={index}
            className={staggerClasses[index % staggerClasses.length]}
          />
        ))}
      </div>
    </section>
  );
}
