export default async function EditMeetingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
        Admin Route Group
      </p>
      <h1 className="mt-3 text-3xl font-bold text-stone-950">Edit Meeting #{id}</h1>
      <p className="mt-4 max-w-2xl text-stone-700">
        This edit route demonstrates the leader-facing route group. Update and delete actions will be implemented with database mutation functions in Week 04.
      </p>
    </section>
  );
}
