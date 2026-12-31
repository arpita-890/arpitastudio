// Zuno privacy policy: page metadata and table of contents.
// The policy text is in ./ZunoPolicy.astro. Keep both in step with the
// app's build and with its Data safety form in Google Play Console.
import type { PolicyMeta } from './types';

export const meta: PolicyMeta = {
  title: "Zuno Privacy Policy | Arpita Studio",
  description: "Privacy Policy for the Zuno card game for Android: data saved on your phone, nearby play over Bluetooth and Wi-Fi, permissions, deletion and contact.",
  heading: "Zuno Privacy Policy",
  intro: "How the Zuno Android card game uses your data, in simple words.",
  effectiveDate: "31 December 2026",
  lastUpdated: "31 December 2026",
  toc: [
    { id: 'introduction', label: 'Introduction' },
    { id: 'collect', label: 'Information we collect' },
    { id: 'use', label: 'How we use it' },
    { id: 'third-parties', label: 'Third-party services' },
    { id: 'security', label: 'Data storage and security' },
    { id: 'retention', label: 'Data retention' },
    { id: 'deletion', label: 'How to delete your data' },
    { id: 'children', label: "Children's privacy" },
    { id: 'changes', label: 'Changes to this policy' },
    { id: 'contact', label: 'Contact us' },
  ],
};
