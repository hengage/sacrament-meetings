import { notFound } from "next/navigation";
import MeetingForm from "@/components/MeetingForm";
import { updateMeeting } from "@/lib/actions";
import { getMeetingById } from "@/lib/meetings-db";

export const dynamic = "force-dynamic";

export default async function EditMeetingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const meetingId = Number(id);

  if (!Number.isInteger(meetingId)) {
    notFound();
  }

  const meeting = await getMeetingById(meetingId);

  if (!meeting) {
    notFound();
  }

  const updateMeetingWithId = updateMeeting.bind(null, meetingId);

  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
        Leader Workspace
      </p>
      <h1 className="mt-3 text-3xl font-bold text-stone-950">
        Edit Meeting #{meetingId}
      </h1>
      <p className="mt-4 max-w-2xl text-stone-700">
        Update the meeting plan. Changes are validated on the server and saved
        directly to the database.
      </p>
      <div className="mt-8">
        <MeetingForm
          action={updateMeetingWithId}
          meeting={meeting}
          submitLabel="Update meeting"
        />
      </div>
    </section>
  );
}
