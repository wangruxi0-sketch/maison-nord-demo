import { redirect } from "next/navigation";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q ? `?q=${encodeURIComponent(params.q)}` : "";
  redirect(`/products${query}`);
}
