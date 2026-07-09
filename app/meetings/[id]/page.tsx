import Link from "next/link";
import { notFound } from "next/navigation";
import MeetingDetail from "@/components/MeetingDetail";
import PrintButton from "@/components/PrintButton";
import { getBaseUrl } from "@/lib/api-url";
import type { ApiErrorResponse, SacramentMeeting } from "@/lib/types";

export const dynamic = "force-dynamic";

interface MeetingResponse {
  meeting: SacramentMeeting;
}

export default async function MeetingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const baseUrl = await getBaseUrl();
  const response = await fetch(`${baseUrl}/api/meetings/${id}`, { cache: "no-store" });

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    const error = (await response.json()) as ApiErrorResponse;
    return (
      <section className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h1 className="text-2xl font-bold">Unable to load meeting</h1>
        <p className="mt-2">{error.error}</p>
        <Link href="/meetings" className="mt-4 inline-block font-semibold underline">
          Return to meetings
        </Link>
      </section>
    );
  }

  const data = (await response.json()) as MeetingResponse;

  return (
    <section>
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link href="/meetings" className="font-semibold text-emerald-800 underline-offset-4 hover:underline">
          Back to meetings
        </Link>
        <PrintButton />
      </div>
      <MeetingDetail meeting={data.meeting} />
    </section>
  );
}
