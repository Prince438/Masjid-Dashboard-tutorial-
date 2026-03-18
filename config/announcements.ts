export interface Announcement {
  id: string;
  title: string;
  body: string;
  badge?: string;
  badgeColor?: string;
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "1",
    title: "Friday Sermon (Khutbah)",
    body: "Topic: \"Strengthening Faith in the Modern Era\" by Imam Ahmad Ibrahim. Friday prayer starts at 1:15 PM.",
    badge: "FRIDAY",
    badgeColor: "emerald",
  },
  {
    id: "2",
    title: "Arabic Language Classes",
    body: "Every Wednesday after Isha prayer. Open to all age groups. Register at the main counter.",
    badge: "WEEKLY",
    badgeColor: "blue",
  },
  {
    id: "3",
    title: "Islamic Studies Series",
    body: "A series every Sunday morning at 8:30 AM — 9:30 AM. Led by Ustaz Rizwan.",
    badge: "SUNDAY",
    badgeColor: "amber",
  },
  {
    id: "4",
    title: "Donations & Infaq",
    body: "Our donation counters are open daily from 9 AM — 5 PM. Infaq can also be made via the QR code below.",
    badge: "IMPORTANT",
    badgeColor: "rose",
  },
  {
    id: "5",
    title: "Masjid Community Cleaning",
    body: "Gotong-royong at the masjid this Saturday at 8:00 AM. All congregants are welcome.",
    badge: "SATURDAY",
    badgeColor: "purple",
  },
];
