import type { Metadata } from "next";
import { CompanyInformationPage } from "@/components/pages/company-information-page";
import { siteCopy } from "@/content/site-copy";
export const metadata: Metadata = siteCopy.ar.metadata.sectors;
export default function Page() { return <CompanyInformationPage locale="ar" page="sectors" />; }
