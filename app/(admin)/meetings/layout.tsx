import Link from "next/link";

export default function AdminMeetingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="mb-8 rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
          Leader Workspace
        </p>
        <nav aria-label="Admin meetings navigation" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/meetings" className="rounded-full bg-stone-100 px-4 py-2 text-stone-800 hover:bg-stone-200">
            Public Meetings
          </Link>
          <Link href="/meetings/new" className="rounded-full bg-emerald-700 px-4 py-2 text-white hover:bg-emerald-800">
            New Meeting
          </Link>
        </nav>
      </div>
      {children}
    </main>
  );
}
