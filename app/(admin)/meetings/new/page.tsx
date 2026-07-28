export default function NewMeetingPage() {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
        Admin Route Group
      </p>
      <h1 className="mt-3 text-3xl font-bold text-stone-950">Create Meeting</h1>
      <p className="mt-4 max-w-2xl text-stone-700">
        This leader-facing route is separated from the public meeting routes with an admin route group. The create form will be wired to database mutations in Week 04.
      </p>
    </section>
  );
}
