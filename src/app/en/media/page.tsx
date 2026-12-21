import type { Metadata } from "next";
import { NewsMediaPage } from "@/components/pages/news-media-page";
import { siteCopy } from "@/content/site-copy";

export const metadata: Metadata = siteCopy.en.metadata.media;

export default function Page() {
  return <NewsMediaPage locale="en" />;
}
