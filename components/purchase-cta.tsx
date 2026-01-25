"use client";

import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tool } from "@/lib/types";
import { formatCurrencyCompact } from "@/lib/utils";

interface PurchaseCTAProps {
  tool: Tool;
}

export function PurchaseCTA({ tool }: PurchaseCTAProps) {
  const priceInCents = tool.price * 100;
  const pricingLabel = tool.pricingType === "subscription" ? "/month" : "one-time";

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Get {tool.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Pricing */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold">
            {formatCurrencyCompact(priceInCents)}
          </span>
          <span className="text-muted-foreground">{pricingLabel}</span>
          {tool.pricingType === "one_time" && (
            <Badge variant="secondary" className="ml-2">
              Lifetime access
            </Badge>
          )}
        </div>

        {/* CTA Button - External Link */}
        <Button
          size="lg"
          className="w-full"
          asChild
        >
          <a
            href={tool.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Tool
            <ExternalLink className="size-4 ml-2" />
          </a>
        </Button>

        {/* What you get */}
        <div className="pt-4 border-t text-sm text-muted-foreground">
          <p className="font-medium text-foreground mb-2">What you&apos;ll receive:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Complete installation instructions</li>
            <li>Access to source code repository</li>
            <li>All future updates included</li>
            <li>Self-hosted - full control of your data</li>
          </ul>
        </div>

        {/* Info note */}
        <p className="text-xs text-muted-foreground text-center">
          You&apos;ll be redirected to the tool&apos;s website to complete your purchase.
        </p>
      </CardContent>
    </Card>
  );
}
