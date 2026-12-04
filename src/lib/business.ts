export const DayOfWeek = {
  MONDAY: "Monday",
  TUESDAY: "Tuesday",
  WEDNESDAY: "Wednesday",
  THURSDAY: "Thursday",
  FRIDAY: "Friday",
  SATURDAY: "Saturday",
  SUNDAY: "Sunday",
} as const;
export type DayOfWeek = (typeof DayOfWeek)[keyof typeof DayOfWeek];

export type BusinessHours = {
  label: string;
  value: string;
  days: readonly DayOfWeek[];
  // 24h "HH:mm"; omitted when the day has no fixed opening hours (e.g. by-appointment-only).
  opens?: string;
  closes?: string;
};

export const business = {
  name: "Maxpal Autos Ltd",
  // Legal-suffix-free name for display contexts (logo, hero, browser title)
  // where "Ltd" reads clunky; business.name stays authoritative for the
  // footer copyright line and the LocalBusiness JSON-LD schema.
  shortName: "Maxpal Autos",
  tagline: "Professional Vehicle Repairs",
  phoneDisplay: "07931 306367",
  phoneHref: "tel:+447931306367",
  addressLines: ["555 Osmaston Rd, Allenton", "Derby, DE24 8NE"] as const,
  postcode: "DE24 8NE",
  serviceRadiusMiles: 10,
  hours: [
    {
      label: "Monday - Saturday",
      value: "8:00 AM - 6:00 PM",
      days: [
        DayOfWeek.MONDAY,
        DayOfWeek.TUESDAY,
        DayOfWeek.WEDNESDAY,
        DayOfWeek.THURSDAY,
        DayOfWeek.FRIDAY,
        DayOfWeek.SATURDAY,
      ],
      opens: "08:00",
      closes: "18:00",
    },
    { label: "Sunday", value: "Priority appointments only", days: [DayOfWeek.SUNDAY] },
  ] as const satisfies readonly BusinessHours[],
  priorityHoursNote:
    "Priority enquiries accepted until 10:00 PM during current summer hours. Availability varies depending on workload and the repair required.",
  googleReviewsHref: "https://www.google.com/maps?cid=7245540820705023155",
  googleWriteReviewHref: "https://g.page/r/CbMUt-f8VI1kEBE/review",
  directionsHref:
    "https://www.google.com/maps/dir//Maxpal+Autos+Ltd,+555+Osmaston+Rd,+Allenton,+Derby+DE24+8NE/@52.9145861,-1.4699676,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x4879f1d19b26e6f9:0x648d54fce7b714b3!2m2!1d-1.4572917!2d52.8988537?hl=en-GB&entry=ttu",
  notificationEmail: process.env.BUSINESS_NOTIFICATION_EMAIL ?? "info@maxpal.co.uk",
} as const;

export type ServiceCategory = {
  id: string;
  title: string;
  items: readonly string[];
};

export const serviceCategories: readonly ServiceCategory[] = [
  { id: "brakes", title: "Brakes", items: ["Pads", "Discs", "Inspection & repair"] },
  {
    id: "suspension",
    title: "Suspension & Steering",
    items: ["Shock absorbers", "Coil springs", "Track rods", "Linkage"],
  },
  { id: "drivetrain", title: "Drivetrain & Starting", items: ["Drive shafts", "Starter motors"] },
  {
    id: "servicing",
    title: "Servicing",
    items: ["Oil & filter", "Transmission fluid", "General servicing"],
  },
  { id: "tyres", title: "Tyres", items: ["Puncture repair"] },
  { id: "aircon", title: "Air Conditioning", items: ["Gas top-up / recharge"] },
  {
    id: "electronics",
    title: "Vehicle Electronics",
    items: ["Radio upgrades", "Dash cam installation"],
  },
  {
    id: "diagnostics",
    title: "Vehicle Diagnosis",
    items: ["Fault code diagnostics", "Warning light checks"],
  },
];

export const priorityIdealFor: readonly string[] = [
  "Urgent brake problems",
  "Vehicle not starting",
  "Suspension or steering problems",
  "Starter motor failure",
  "Cars needing urgent servicing",
  "Selected mobile repairs",
];

export const whyUs: readonly string[] = [
  "Priority appointments available",
  "Same-day availability on selected jobs",
  "Clear pricing before work begins",
  "Mobile service for selected repairs",
  "Workshop based in Derby",
  "Quality parts, professional repairs",
];

export type Review = {
  quote: string;
  name: string;
  isPlaceholder?: boolean;
};

export const reviews: readonly Review[] = [
  {
    quote:
      "Phoned this mechanic and he turned up to my house within 20 minutes on a Sunday evening! He figured the issue, and swiftly fixed it with no problems. Highly recommend.",
    name: "Homairah Khan",
  },
  {
    quote:
      "They're a team of professional, reliable & highly trusted automobile mechanic based in derby. They ran a diagnostic on my car, fixed the problem and it was one of the best decision I made since I bought my car. Max Fix is an automobile genius.",
    name: "John Ojiebun (Bigjohny Da Talkative)",
  },
  {
    quote:
      "Great service and staff are so organized. Heard they’re new and got a referral from a friend, I’d be visiting again and I sure recommend.",
    name: "Oluwasegun Odudimu",
  },
];

export type UrgencyOption = {
  value: string;
  label: string;
};

export const urgencyOptions: readonly UrgencyOption[] = [
  { value: "today", label: "Today / Urgent" },
  { value: "24h", label: "Within 24 hours" },
  { value: "2-3d", label: "Within 2-3 days" },
  { value: "week", label: "This week" },
];

export type ServiceTypeOption = {
  value: string;
  label: string;
};

export const serviceTypeOptions: readonly ServiceTypeOption[] = [
  { value: "workshop", label: "Workshop appointment" },
  { value: "mobile", label: "Mobile mechanic" },
  { value: "either", label: "Either is fine" },
];
