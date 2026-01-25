// DISABLED: Kept for future use - purchases now handled on external tool websites
// This page now redirects to the homepage

import { redirect } from "next/navigation";

export default function SuccessPage() {
  // Redirect to homepage since purchases are handled externally
  redirect("/");
}

/*
// Original success page - kept for reference if payments are re-enabled

import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { getStripe } from "@/lib/stripe";
import { getToolContent } from "@/lib/tools";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id } = await searchParams;

  if (!session_id) {
    notFound();
  }

  try {
    // Fetch Stripe session
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status !== "paid") {
      notFound();
    }

    // Get tool data
    const toolId = session.metadata?.toolId;
    const toolWithContent = toolId ? await getToolContent(toolId) : null;

    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-2xl w-full space-y-6">
          <div className="text-center space-y-2">
            <CheckCircle className="size-16 text-green-500 mx-auto" />
            <h1 className="text-3xl font-bold">Thank you for your purchase!</h1>
            <p className="text-muted-foreground">
              A confirmation email has been sent to {session.customer_email}
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Product</span>
                <span className="font-medium">{toolWithContent?.name || "Tool"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount paid</span>
                <span className="font-medium">{formatCurrency(session.amount_total || 0)}</span>
              </div>
            </CardContent>
          </Card>

          {toolWithContent?.content && (
            <Card>
              <CardHeader>
                <CardTitle>Installation Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="prose prose-sm max-w-none dark:prose-invert"
                  dangerouslySetInnerHTML={{ __html: toolWithContent.content }}
                />
              </CardContent>
            </Card>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/signup">Create Account</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">Browse More Tools</Link>
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Questions? Contact us at support@digitalee.com
          </p>
        </div>
      </main>
    );
  } catch (error) {
    console.error("[success] Error fetching session:", error);
    notFound();
  }
}
*/
