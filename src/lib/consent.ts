import type { CookieConsentConfig } from "vanilla-cookieconsent";

export const ConsentCategory = {
  NECESSARY: "necessary",
  ANALYTICS: "analytics",
  ADVERTISING: "advertising",
} as const;

export type ConsentCategory = (typeof ConsentCategory)[keyof typeof ConsentCategory];

type GoogleConsentValue = "granted" | "denied";

export type GoogleConsentState = {
  analytics_storage: GoogleConsentValue;
  ad_storage: GoogleConsentValue;
  ad_user_data: GoogleConsentValue;
  ad_personalization: GoogleConsentValue;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export const DENIED_CONSENT: GoogleConsentState = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

/** Maps the visitor's accepted categories onto Google consent mode v2 signals. */
export function toGoogleConsent(accepted: string[]): GoogleConsentState {
  const analytics = accepted.includes(ConsentCategory.ANALYTICS);
  const advertising = accepted.includes(ConsentCategory.ADVERTISING);
  const toValue = (isGranted: boolean): GoogleConsentValue => (isGranted ? "granted" : "denied");

  return {
    analytics_storage: toValue(analytics),
    ad_storage: toValue(advertising),
    ad_user_data: toValue(advertising),
    ad_personalization: toValue(advertising),
  };
}

export function loadsGoogleTagManager(accepted: string[]): boolean {
  return (
    accepted.includes(ConsentCategory.ANALYTICS) || accepted.includes(ConsentCategory.ADVERTISING)
  );
}

/**
 * Pushes a consent mode command onto the dataLayer. GTM only recognises the
 * `arguments` object (not an array), which is why this mirrors Google's gtag().
 */
export function pushConsentCommand(command: "default" | "update", state: GoogleConsentState): void {
  window.dataLayer ??= [];
  pushArguments("consent", command, state);
}

// GTM requires the literal `arguments` object, so the rest param is declared only for typing.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function pushArguments(..._args: unknown[]): void {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
}

const GA_COOKIES = [{ name: /^(_ga|_gid|_gat)/ }];
const GOOGLE_ADS_COOKIES = [{ name: /^_gcl_/ }];

export const consentConfig = {
  autoClearCookies: true,
  guiOptions: {
    consentModal: { layout: "bar", position: "bottom", equalWeightButtons: true },
    preferencesModal: { layout: "box", equalWeightButtons: true },
  },
  categories: {
    [ConsentCategory.NECESSARY]: { enabled: true, readOnly: true },
    [ConsentCategory.ANALYTICS]: {
      autoClear: { cookies: GA_COOKIES, reloadPage: true },
    },
    [ConsentCategory.ADVERTISING]: {
      autoClear: { cookies: GOOGLE_ADS_COOKIES, reloadPage: true },
    },
  },
  language: {
    default: "en",
    translations: {
      en: {
        consentModal: {
          label: "Cookie consent",
          title: "Cookies on this site",
          description:
            "We'd like to use cookies to understand how the site is used and to show you our ads on other sites. These stay off unless you accept.",
          acceptAllBtn: "Accept all",
          acceptNecessaryBtn: "Reject all",
          showPreferencesBtn: "Manage preferences",
          footer: '<a href="/privacy#cookies">Privacy Policy</a>',
        },
        preferencesModal: {
          title: "Cookie preferences",
          acceptAllBtn: "Accept all",
          acceptNecessaryBtn: "Reject all",
          savePreferencesBtn: "Save preferences",
          closeIconLabel: "Close",
          sections: [
            {
              title: "How we use cookies",
              description:
                'Choose which cookies you are happy for us to use. You can change this at any time from the "Cookie settings" link in the footer. See our <a href="/privacy#cookies">Privacy Policy</a> for details.',
            },
            {
              title: "Strictly necessary",
              description:
                "Remembers your cookie choice. The site cannot respect your preferences without it.",
              linkedCategory: ConsentCategory.NECESSARY,
              cookieTable: {
                headers: { name: "Name", description: "Purpose" },
                body: [{ name: "cc_cookie", description: "Stores your cookie choice." }],
              },
            },
            {
              title: "Analytics",
              description:
                "Helps us understand how the site is used (pages visited, device and browser) so we can improve it.",
              linkedCategory: ConsentCategory.ANALYTICS,
              cookieTable: {
                headers: { name: "Name", description: "Purpose" },
                body: [{ name: "_ga, _ga_*", description: "Google Analytics usage measurement." }],
              },
            },
            {
              title: "Advertising and remarketing",
              description:
                "Lets us measure our advertising and show you our ads on other websites after you have visited this one.",
              linkedCategory: ConsentCategory.ADVERTISING,
              cookieTable: {
                headers: { name: "Name", description: "Purpose" },
                body: [{ name: "_gcl_*", description: "Google Ads conversion and remarketing." }],
              },
            },
          ],
        },
      },
    },
  },
} satisfies CookieConsentConfig;
