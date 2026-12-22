import type { Metadata } from "next";
import { PageTitle } from "@/components/sections";
export const metadata: Metadata = { title: "Tour Blogs" };
// The reference blog page currently has no published articles; preserve its layout.
export default function BlogPage() {
  return <PageTitle>Tour Blogs</PageTitle>;
}
