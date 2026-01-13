import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tool } from "@/lib/types";
import { formatCurrencyCompact } from "@/lib/utils";

interface PurchaseCTAProps {
  tool: Tool;
}

export function PurchaseCTA({ tool }: PurchaseCTAProps) {
  const priceInCents = tool.price * 100; // convert to cents for display

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Get Access to {tool.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Pricing */}
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold">
            {formatCurrencyCompact(priceInCents)}
          </span>
          <span className="text-muted-foreground">one-time payment</span>
        </div>

        {/* CTA Button */}
        <Button size="lg" className="w-full">
          Get Access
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

        {/* Cancer research note */}
        <p className="text-xs text-muted-foreground text-center pt-2 border-t">
          100% of profits support cancer research
        </p>

        {/* Already purchased notice */}
        <p className="text-xs text-muted-foreground text-center">
          Already purchased?{" "}
          <a href="/signin" className="underline">
            Sign in
          </a>{" "}
          to access your tools, or check your email for instructions.
        </p>
      </CardContent>
    </Card>
  );
}
