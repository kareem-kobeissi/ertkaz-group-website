import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/careers-page";
import { siteCopy } from "@/content/site-copy";

export const metadata: Metadata = siteCopy.ar.metadata.careers;

export default function ArabicCareersPage() {
  return <CareersPage locale="ar" />;
}
