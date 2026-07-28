import Link from "next/link";
import { getCurrentSundayMeeting, getMeetingsCount } from "@/lib/meetings-db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [currentMeeting, meetingCount] = await Promise.all([
    getCurrentSundayMeeting(),
    getMeetingsCount(),
  ]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <section className="rounded-3xl bg-slate-950 px-8 py-12 text-white shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
          Ward planning workspace
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Sacrament Meeting Planner
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-200">
          Review upcoming sacrament meetings, search the meeting archive, and
          prepare details for ward leaders from one simple Next.js dashboard.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/meetings"
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
          >
            View meetings
          </Link>
          <Link
            href="/meetings/current"
            className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Current Sunday
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Database records
          </p>
          <p className="mt-3 text-4xl font-bold text-slate-950">{meetingCount}</p>
          <p className="mt-2 text-slate-600">
            Seeded sacrament meeting plans are loaded from Postgres.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Current plan
          </p>
          {currentMeeting ? (
            <>
              <h2 className="mt-3 text-2xl font-bold text-slate-950">
                {currentMeeting.date}
              </h2>
              <p className="mt-2 text-slate-600">
                Conducting: {currentMeeting.conducting}
              </p>
              <Link
                href={`/meetings/${currentMeeting.id}`}
                className="mt-4 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                Open meeting details
              </Link>
            </>
          ) : (
            <p className="mt-3 text-slate-600">No current meeting is available.</p>
          )}
        </article>
      </section>
    </main>
  );
}
