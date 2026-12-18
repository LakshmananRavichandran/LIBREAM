import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Web Apps, Mobile Apps, SEO & Paid Ads | Libream",
  description:
    "Explore Libream's 10 software and growth services: web apps, startup MVPs, mobile apps, AI integrations, SEO, and paid ads.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
