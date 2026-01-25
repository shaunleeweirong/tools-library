// DISABLED: Kept for future use - payments now handled on external tool websites
// To re-enable: uncomment the code below and configure STRIPE_SECRET_KEY

/*
import Stripe from "stripe";

// Server-side Stripe client (lazy initialization)
let stripeInstance: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeInstance) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error("STRIPE_SECRET_KEY environment variable is not set");
    }
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-12-15.clover",
      typescript: true,
    });
  }
  return stripeInstance;
}
*/

// Placeholder export to prevent import errors
export function getStripe(): never {
  throw new Error(
    "[stripe] Stripe payments are disabled. Purchases are handled on external tool websites."
  );
}
