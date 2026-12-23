import type { Metadata } from "next";
import { ChainProgress, Header } from "@/components/Chrome";
import { Journey } from "@/components/Journey";
import { Sections } from "@/components/Sections";
import { StructuredData } from "@/components/StructuredData";
import { WorldLoader } from "@/components/WorldLoader";

/** Personalised links such as /?for=demo all count as this one page. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <>
      <StructuredData />
      <WorldLoader />
      <Header />
      <Sections />
      <ChainProgress />
      <Journey />
    </>
  );
}
