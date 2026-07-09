import Link from "next/link";
import type { SacramentMeeting } from "@/lib/types";

interface MeetingCardProps {
  meeting: SacramentMeeting;
}

const meetingTypeLabels: Record<SacramentMeeting["meetingType"], string> = {
  testimony: "Testimony Meeting",
  regular: "Regular Sacrament Meeting",
  stake: "Stake Meeting",
  general: "General Conference",
};

export default function MeetingCard({ meeting }: MeetingCardProps) {
  const date = new Date(`${meeting.date}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
        {meetingTypeLabels[meeting.meetingType]}
      </p>
      <h2 className="mt-3 text-2xl font-bold text-stone-950">{date}</h2>
      <dl className="mt-4 grid gap-2 text-sm text-stone-700">
        <div>
          <dt className="font-semibold text-stone-900">Presiding</dt>
          <dd>{meeting.presiding}</dd>
        </div>
        <div>
          <dt className="font-semibold text-stone-900">Conducting</dt>
          <dd>{meeting.conducting}</dd>
        </div>
      </dl>
      <Link
        href={`/meetings/${meeting.id}`}
        className="mt-6 inline-flex w-fit rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        View agenda
      </Link>
    </article>
  );
}
