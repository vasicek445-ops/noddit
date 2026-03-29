import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-03-25.dahlia',
});

// Price IDs — replace with actual Stripe price IDs after creating products
export const PRICE_IDS = {
  starter_monthly: 'price_starter_monthly_placeholder',
  creator_monthly: 'price_creator_monthly_placeholder',
  business_monthly: 'price_business_monthly_placeholder',
  extra_credit: 'price_extra_credit_placeholder',
} as const;

/**
 * Create a Stripe Checkout session for a subscription plan.
 */
export async function createCheckoutSession({
  userId,
  email,
  priceId,
  successUrl,
  cancelUrl,
}: {
  userId: string;
  email: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
}): Promise<Stripe.Checkout.Session> {
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer_email: email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { userId },
  });

  return session;
}
