import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToolWithContent } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface ToolDetailProps {
  tool: ToolWithContent;
}

export function ToolDetail({ tool }: ToolDetailProps) {
  return (
    <article>
      {/* Back link */}
      <div className="mb-6">
        <Button variant="ghost" asChild>
          <Link href="/">← Back to Tools</Link>
        </Button>
      </div>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{tool.name}</h1>
          <Badge variant="secondary" className="text-sm">
            {tool.category}
          </Badge>
        </div>
        <p className="text-lg text-muted-foreground">{tool.fullDescription}</p>
      </header>

      {/* Technical requirements */}
      {tool.technicalRequirements && (
        <section className="mb-8 p-4 bg-muted rounded-lg">
          <h2 className="font-semibold mb-2">Technical Requirements</h2>
          <p className="text-sm text-muted-foreground">{tool.technicalRequirements}</p>
        </section>
      )}

      {/* Last updated */}
      {tool.lastUpdated && (
        <p className="text-sm text-muted-foreground mb-8">
          Last updated: {formatDate(tool.lastUpdated)}
        </p>
      )}
    </article>
  );
}
