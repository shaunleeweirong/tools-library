"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tool, CheckoutRequest, CheckoutResponse, ErrorResponse } from "@/lib/types";
import { formatCurrencyCompact } from "@/lib/utils";

interface PurchaseCTAProps {
  tool: Tool;
}

export function PurchaseCTA({ tool }: PurchaseCTAProps) {
  const [isLoading, setIsLoading] = useState(false);
  const priceInCents = tool.price * 100;

  async function handleCheckout() {
    setIsLoading(true);

    try {
      const body: CheckoutRequest = {
        toolId: tool.id,
        amount: priceInCents,
      };

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorData: ErrorResponse = await response.json();
        throw new Error(errorData.message || "Failed to create checkout session");
      }

      const data: CheckoutResponse = await response.json();
      window.location.href = data.url;
    } catch (error) {
      console.error("[PurchaseCTA] Checkout error:", error);
      window.alert(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
      setIsLoading(false);
    }
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Get Access to {tool.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Pricing */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold">
            {formatCurrencyCompact(priceInCents)}
          </span>
          <span className="text-muted-foreground">one-time payment</span>
        </div>

        {/* CTA Button */}
        <Button
          size="lg"
          className="w-full"
          onClick={handleCheckout}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Processing...
            </>
          ) : (
            "Get Access"
          )}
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
