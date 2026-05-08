import { notFound } from "next/navigation";
import { getAnalysisById } from "@/lib/analyses";
import { PrintView } from "./PrintView";

export default async function PrintPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mini?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const a = getAnalysisById(id);
  if (!a) notFound();
  return <PrintView analysis={a} mini={sp.mini === "1"} />;
}
