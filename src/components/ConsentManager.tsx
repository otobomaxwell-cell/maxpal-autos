"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import * as CookieConsent from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import {
  consentConfig,
  DENIED_CONSENT,
  loadsGoogleTagManager,
  pushConsentCommand,
  toGoogleConsent,
} from "@/lib/consent";

export type ConsentManagerProps = {
  gtmId?: string;
};

/** Runs the cookie consent UI and loads GTM only after analytics or advertising is accepted, with consent mode signals pushed first. */
export function ConsentManager({ gtmId }: ConsentManagerProps) {
  const [shouldLoadGtm, setShouldLoadGtm] = useState(false);

  useEffect(() => {
    if (!gtmId) return;

    function syncConsent(): void {
      const { acceptedCategories } = CookieConsent.getUserPreferences();
      pushConsentCommand("update", toGoogleConsent(acceptedCategories));
      setShouldLoadGtm(loadsGoogleTagManager(acceptedCategories));
    }

    pushConsentCommand("default", DENIED_CONSENT);
    void CookieConsent.run({
      ...consentConfig,
      onConsent: syncConsent,
      onChange: syncConsent,
    });
  }, [gtmId]);

  if (!gtmId || !shouldLoadGtm) return null;
  return <GoogleTagManager gtmId={gtmId} />;
}
