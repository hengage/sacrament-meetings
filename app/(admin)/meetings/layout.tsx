import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";

export default function AdminMeetingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="mb-8 rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
              Leader Workspace
            </p>
            <p className="mt-2 text-sm text-stone-600">
              Protected bishopric tools for creating and updating meeting plans.
            </p>
          </div>
          <SignOutButton />
        </div>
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
