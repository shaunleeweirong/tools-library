import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getToolById, getToolContent, getAllToolIds } from "@/lib/tools";
import { ToolDetail } from "@/components/tool-detail";
import { PurchaseCTA } from "@/components/purchase-cta";

interface ToolPageProps {
  params: Promise<{ id: string }>;
}

// Generate static pages for all tools at build time
export async function generateStaticParams() {
  const toolIds = getAllToolIds();
  return toolIds.map((id) => ({ id }));
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { id } = await params;
  const tool = getToolById(id);

  if (!tool) {
    return {
      title: "Tool Not Found",
    };
  }

  return {
    title: `${tool.name} | Digitalee`,
    description: tool.shortDescription,
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { id } = await params;
  const toolWithContent = await getToolContent(id);

  if (!toolWithContent) {
    notFound();
  }

  return (
    <div className="max-w-3xl">
      <ToolDetail tool={toolWithContent} />
      <PurchaseCTA tool={toolWithContent} />
    </div>
  );
}
