import type { Metadata } from "next";
import { AboutSection, PageTitle } from "@/components/sections";
export const metadata: Metadata = { title: "About Us" };
export default function AboutPage() {
  return (
    <>
      <PageTitle>About Us</PageTitle>
      <AboutSection standalone />
    </>
  );
}
