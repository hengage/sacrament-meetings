import MeetingCard from "@/components/MeetingCard";
import { getBaseUrl } from "@/lib/api-url";
import type { SacramentMeeting } from "@/lib/types";

export const dynamic = "force-dynamic";

interface MeetingsResponse {
  meetings: SacramentMeeting[];
}

export default async function MeetingsPage() {
  const baseUrl = await getBaseUrl();
  const response = await fetch(`${baseUrl}/api/meetings`, { cache: "no-store" });
  const data = (await response.json()) as MeetingsResponse;

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
          Meeting Archive
        </p>
        <h1 className="mt-3 text-4xl font-bold text-stone-950">Sacrament Meetings</h1>
        <p className="mt-3 max-w-2xl text-stone-700">
          Browse current and past programs prepared for sacrament meeting planning.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {data.meetings.map((meeting) => (
          <MeetingCard key={meeting.id} meeting={meeting} />
        ))}
      </div>
    </section>
  );
}
