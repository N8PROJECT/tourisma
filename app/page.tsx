import type { Metadata } from "next";
import LandingPage from "./landing";
import { seo } from "./data";

type PageProps = {searchParams: Promise<{lang?: string | string[]}>};

export async function generateMetadata({searchParams}: PageProps): Promise<Metadata> {
  return seo[(await searchParams).lang === "id" ? "id" : "en"];
}

export default async function Page({searchParams}: PageProps) {
  return <LandingPage initialLanguage={(await searchParams).lang === "id" ? "id" : "en"} />;
}
