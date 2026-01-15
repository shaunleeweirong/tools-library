import { HeroBanner } from "@/components/hero-banner";
import { ToolsGrid } from "@/components/tools-grid";
import { getPopularTools } from "@/lib/tools";

export default function DashboardHome() {
  const tools = getPopularTools();

  return (
    <div className="space-y-8">
      <HeroBanner />
      <ToolsGrid tools={tools} title="Popular" />
    </div>
  );
}
