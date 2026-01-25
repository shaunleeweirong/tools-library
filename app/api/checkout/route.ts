// DISABLED: Kept for future use - payments now handled on external tool websites
// To re-enable: uncomment the code below and configure Stripe

import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "checkout_disabled",
      message: "Checkout is disabled. Please visit the tool's website to purchase.",
    },
    { status: 410 } // Gone
  );
}

/*
import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getToolById } from "@/lib/tools";
import { CheckoutRequest, CheckoutResponse, ErrorResponse } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequest = await request.json();
    const { toolId, amount } = body;

    // Validate tool exists
    const tool = getToolById(toolId);
    if (!tool) {
      return NextResponse.json<ErrorResponse>(
        { error: "invalid_tool", message: "Tool not found" },
        { status: 404 }
      );
    }

    // Validate price matches (prevent tampering)
    const expectedAmount = tool.price * 100;
    if (amount !== expectedAmount) {
      return NextResponse.json<ErrorResponse>(
        { error: "price_mismatch", message: "Price does not match" },
        { status: 400 }
      );
    }

    // Get app URL for redirects
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Create Stripe Checkout Session
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: amount,
            product_data: {
              name: tool.name,
              description: tool.shortDescription,
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/tools/${toolId}`,
      metadata: {
        toolId: toolId,
      },
    });

    return NextResponse.json<CheckoutResponse>({ url: session.url! });
  } catch (error) {
    console.error("[checkout] Error creating session:", error);
    return NextResponse.json<ErrorResponse>(
      { error: "checkout_error", message: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
*/
