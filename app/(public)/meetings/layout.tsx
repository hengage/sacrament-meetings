import Link from "next/link";

export default function MeetingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8 rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4">
        <nav aria-label="Meetings navigation" className="flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/meetings" className="rounded-full bg-white px-4 py-2 text-emerald-900 shadow-sm hover:bg-emerald-100">
            All Meetings
          </Link>
          <Link href="/meetings/current" className="rounded-full bg-white px-4 py-2 text-emerald-900 shadow-sm hover:bg-emerald-100">
            Current Sunday
          </Link>
          <Link href="/meetings/new" className="rounded-full bg-emerald-700 px-4 py-2 text-white shadow-sm hover:bg-emerald-800">
            Admin: New Meeting
          </Link>
        </nav>
      </div>
      {children}
    </main>
  );
}
