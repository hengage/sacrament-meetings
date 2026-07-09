import Image from "next/image";
import Link from "next/link";
import { getCurrentSundayMeeting, getMeetings } from "@/lib/meetings-db";

export default function Home() {
  const currentMeeting = getCurrentSundayMeeting();
  const meetingCount = getMeetings().length;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
            Cedar Hills Ward
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-stone-950 sm:text-6xl">
            Plan sacrament meetings with clarity and care.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
            Review upcoming programs, navigate meeting details, and prepare a
            printable agenda for leaders and members.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/meetings"
              className="rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
            >
              View all meetings
            </Link>
            <Link
              href="/meetings/current"
              className="rounded-full border border-emerald-700 px-6 py-3 font-semibold text-emerald-800 hover:bg-emerald-50"
            >
              Current Sunday
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <Image
            src="/globe.svg"
            alt="Globe icon representing worldwide worship"
            width={96}
            height={96}
            className="mx-auto"
            priority
          />
          <h2 className="mt-6 text-2xl font-bold text-stone-950">Planner Snapshot</h2>
          <p className="mt-3 text-stone-700">
            {meetingCount} meeting records are available. The current planner
            points to meeting #{currentMeeting.id} on {currentMeeting.date}.
          </p>
        </div>
      </section>
    </main>
  );
}
