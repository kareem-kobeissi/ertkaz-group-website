import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/careers-page";
import { siteCopy } from "@/content/site-copy";

export const metadata: Metadata = siteCopy.en.metadata.careers;

export default function EnglishCareersPage() {
  return <CareersPage locale="en" />;
}
