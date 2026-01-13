import { HeroBanner } from "@/components/hero-banner";
import { ToolsGrid } from "@/components/tools-grid";
import { getAllTools } from "@/lib/tools";

export default function DashboardHome() {
  const tools = getAllTools();

  return (
    <div className="space-y-8">
      <HeroBanner />
      <ToolsGrid tools={tools} title="Popular" />
    </div>
  );
}
