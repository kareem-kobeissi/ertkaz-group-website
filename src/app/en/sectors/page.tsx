import type { Metadata } from "next";
import { CompanyInformationPage } from "@/components/pages/company-information-page";
import { siteCopy } from "@/content/site-copy";
export const metadata: Metadata = siteCopy.en.metadata.sectors;
export default function Page() { return <CompanyInformationPage locale="en" page="sectors" />; }
