/** GTM (and the consent UI that gates it) only exists in production builds with an ID set. */
export const gtmId =
  process.env.NODE_ENV === "production" ? process.env.NEXT_PUBLIC_GTM_ID : undefined;
