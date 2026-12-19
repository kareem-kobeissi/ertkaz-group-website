import type { Metadata } from "next";
import { DigitalSolutionsPage } from "@/components/pages/digital-solutions-page";
import { siteCopy } from "@/content/site-copy";
export const metadata: Metadata = siteCopy.en.metadata.digital;
export default function EnglishDigitalPage() { return <DigitalSolutionsPage locale="en" />; }
