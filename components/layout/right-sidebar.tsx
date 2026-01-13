import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface RightSidebarProps {
  children: React.ReactNode;
  className?: string;
}

export function RightSidebar({ children, className }: RightSidebarProps) {
  return (
    <aside
      className={cn(
        "hidden lg:block w-80 shrink-0 border-l bg-background",
        className
      )}
    >
      <ScrollArea className="h-[calc(100vh-4rem)]">
        <div className="p-4 space-y-6">{children}</div>
      </ScrollArea>
    </aside>
  );
}
