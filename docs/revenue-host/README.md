# Revenue Account Host

This directory contains a dependency-free static host for Stripe Connect
onboarding.

Serve it locally:

```sh
python3 -m http.server 4173 --directory docs/revenue-host
```

The page requires an HTTPS Stripe account-link URL from a server-side Stripe
integration. Supply it using either:

- `window.REVENUE_HOST_CONFIG.stripeOnboardingUrl` in a page configuration
  script, or
- the `stripe_onboarding_url` query parameter.

Do not place Stripe secret keys in this static host or in query parameters.
