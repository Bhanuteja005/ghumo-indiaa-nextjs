import type { Metadata } from "next";
import { PageTitle } from "@/components/sections";
import { Packages } from "@/components/tours";
import { destinations } from "@/lib/data";
export const metadata: Metadata = { title: "Tour Packages" };
export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const { destination } = await searchParams;
  const selected = destinations.find((d) => d.name === destination);
  return (
    <>
      <PageTitle>Tour Packages</PageTitle>
      <Packages
        full={!selected}
        initialDestination={selected?.name}
        key={selected?.name || "all"}
      />
    </>
  );
}
