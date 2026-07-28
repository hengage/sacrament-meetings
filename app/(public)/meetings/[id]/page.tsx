import Link from "next/link";
import { notFound } from "next/navigation";
import MeetingDetail from "@/components/MeetingDetail";
import PrintButton from "@/components/PrintButton";
import { getMeetingById } from "@/lib/meetings-db";

export const dynamic = "force-dynamic";

export default async function MeetingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const meetingId = Number(id);

  if (!Number.isInteger(meetingId)) {
    return (
      <section className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h1 className="text-2xl font-bold">Unable to load meeting</h1>
        <p className="mt-2">Meeting id must be a valid number.</p>
        <Link href="/meetings" className="mt-4 inline-block font-semibold underline">
          Return to meetings
        </Link>
      </section>
    );
  }

  const meeting = await getMeetingById(meetingId);

  if (!meeting) {
    notFound();
  }

  return (
    <section>
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link href="/meetings" className="font-semibold text-emerald-800 underline-offset-4 hover:underline">
          Back to meetings
        </Link>
        <PrintButton />
      </div>
      <MeetingDetail meeting={meeting} />
    </section>
  );
}
