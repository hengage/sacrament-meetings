import Link from "next/link";

export default function EditMeetingNotFound() {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
        Meeting not found
      </p>
      <h1 className="mt-3 text-3xl font-bold text-stone-950">
        We could not find that meeting.
      </h1>
      <p className="mt-4 max-w-2xl text-stone-700">
        The meeting may have been deleted, or the link may point to an invalid
        meeting ID.
      </p>
      <Link
        href="/meetings"
        className="mt-6 inline-flex rounded-full bg-emerald-700 px-5 py-2 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
      >
        Back to meetings
      </Link>
    </section>
  );
}
