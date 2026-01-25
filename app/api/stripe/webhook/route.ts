// DISABLED: Kept for future use - payments now handled on external tool websites
// To re-enable: uncomment the code below and configure Stripe webhook secret

import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "webhook_disabled",
      message: "Stripe webhooks are disabled. Payments are handled externally.",
    },
    { status: 410 } // Gone
  );
}

/*
import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { sendToolAccessEmail } from "@/lib/email";
import { saveTransaction } from "@/lib/db";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    console.error("[webhook] Missing stripe-signature header");
    return NextResponse.json(
      { error: "missing_signature", message: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("[webhook] STRIPE_WEBHOOK_SECRET not configured");
    return NextResponse.json(
      { error: "config_error", message: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  let event: Stripe.Event;

  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    console.error("[webhook] Signature verification failed:", error);
    return NextResponse.json(
      { error: "invalid_signature", message: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  // Handle checkout.session.completed event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    // Extract transaction details
    const transaction = {
      stripeSessionId: session.id,
      email: session.customer_email || session.customer_details?.email || "",
      name: session.customer_details?.name || "",
      amount: session.amount_total || 0,
      toolId: session.metadata?.toolId || "",
      createdAt: new Date().toISOString(),
    };

    console.log("[webhook] Payment completed:", transaction);

    // Send access email
    await sendToolAccessEmail({
      email: transaction.email,
      name: transaction.name,
      amount: transaction.amount,
      toolId: transaction.toolId,
    });

    // Save to database
    await saveTransaction({
      stripeSessionId: transaction.stripeSessionId,
      email: transaction.email,
      name: transaction.name,
      amount: transaction.amount,
      toolId: transaction.toolId,
    });
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
*/
