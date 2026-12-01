function resolvePaymentLink(env) {
  // Use the studio owner's configured link and ignore any URL supplied by a visitor.
  const value = env.PRWL_STRIPE_PAYMENT_LINK?.trim() ?? '';
  if (!/^https:\/\/buy\.stripe\.com\/(?:test_)?[A-Za-z0-9]+$/.test(value)) {
    return { available: false };
  }

  const testMode = value.startsWith('https://buy.stripe.com/test_');
  if (testMode && env.VERCEL_ENV === 'production') return { available: false };

  return { available: true, url: value, testMode };
}

export function createStudioPaymentHandler(env = process.env) {
  return function studioPayment(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET');
      res.statusCode = 405;
      res.end(JSON.stringify({ error: 'Method not allowed.' }));
      return;
    }
    res.end(JSON.stringify(resolvePaymentLink(env)));
  };
}

export default createStudioPaymentHandler();
