import { getAllTools } from "@/lib/tools";
import { ToolsGrid } from "@/components/tools-grid";

export const metadata = {
  title: "Browse All Tools | Digitalee",
  description: "Discover all professional tools for your workflow",
};

export default function BrowsePage() {
  const tools = getAllTools();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Browse All Tools</h1>
        <p className="text-muted-foreground">
          Discover {tools.length} professional tools for your workflow
        </p>
      </div>
      <ToolsGrid tools={tools} title="" showViewAll={false} />
    </div>
  );
}
