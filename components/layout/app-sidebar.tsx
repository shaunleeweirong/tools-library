"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid3X3, Building2 } from "lucide-react";
// DISABLED: Kept for future use
// import { ShoppingBag, ArrowRight } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
// DISABLED: Kept for future use
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Browse Tools",
    url: "/browse",
    icon: Grid3X3,
  },
  {
    title: "About",
    url: "/about",
    icon: Building2,
  },
  // DISABLED: Kept for future use
  // {
  //   title: "My Purchases",
  //   url: "/purchases",
  //   icon: ShoppingBag,
  // },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-sm font-bold">D</span>
          </div>
          <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">
            Digitalee
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                    >
                      <Link href={item.url}>
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {/* DISABLED: Upgrade CTA - Kept for future use
        <div className="rounded-lg bg-primary/10 p-4 group-data-[collapsible=icon]:hidden">
          <p className="mb-1 text-sm font-medium">Upgrade to Pro</p>
          <p className="mb-3 text-xs text-muted-foreground">
            Get access to premium tools
          </p>
          <Button size="sm" className="w-full gap-2">
            Upgrade <ArrowRight className="size-3" />
          </Button>
        </div>
        */}

        {/* DISABLED: User Profile - Kept for future use
        <div className="mt-4 flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
          <Avatar className="size-8">
            <AvatarImage src="" alt="User" />
            <AvatarFallback className="bg-primary/20 text-primary">
              G
            </AvatarFallback>
          </Avatar>
          <div className="group-data-[collapsible=icon]:hidden">
            <p className="text-sm font-medium">Guest User</p>
            <p className="text-xs text-muted-foreground">Sign in</p>
          </div>
        </div>
        */}
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
