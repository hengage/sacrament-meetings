import type { Metadata } from "next";
import MeetingForm from "@/components/MeetingForm";
import { createMeeting } from "@/lib/actions";

export const metadata: Metadata = {
  title: "Create Meeting",
  description:
    "Protected bishopric form for creating a sacrament meeting plan with hymns, prayers, speakers, and ward business.",
};

export default function NewMeetingPage() {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
        Leader Workspace
      </p>
      <h1 className="mt-3 text-3xl font-bold text-stone-950">Create Meeting</h1>
      <p className="mt-4 max-w-2xl text-stone-700">
        Add a sacrament meeting plan with hymns, prayers, speakers, and ward
        business. Required fields are validated on the server before saving.
      </p>
      <div className="mt-8">
        <MeetingForm action={createMeeting} submitLabel="Create meeting" />
      </div>
    </section>
  );
}
