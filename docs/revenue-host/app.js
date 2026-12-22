"use strict";

const form = document.querySelector("#onboarding-form");
const warning = document.querySelector("#configuration-warning");
const continueButton = document.querySelector("#continue-button");

function getOnboardingUrl() {
  const fromConfig =
    window.REVENUE_HOST_CONFIG &&
    window.REVENUE_HOST_CONFIG.stripeOnboardingUrl;
  const fromQuery = new URLSearchParams(window.location.search).get(
    "stripe_onboarding_url",
  );
  const candidate =
    typeof fromConfig === "string" && fromConfig ? fromConfig : fromQuery;

  if (!candidate) {
    return null;
  }

  try {
    const url = new URL(candidate, window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

const onboardingUrl = getOnboardingUrl();
warning.hidden = Boolean(onboardingUrl);
continueButton.disabled = !onboardingUrl;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!onboardingUrl) {
    return;
  }

  const formData = new FormData(form);
  const url = new URL(onboardingUrl, window.location.origin);
  url.searchParams.set("display_name", String(formData.get("displayName")));
  url.searchParams.set("email", String(formData.get("email")));
  window.location.assign(url);
});
