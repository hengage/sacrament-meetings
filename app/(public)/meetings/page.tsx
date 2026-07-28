import { Suspense } from "react";
import MeetingCard from "@/components/MeetingCard";
import MeetingSearch from "@/components/MeetingSearch";
import Pagination from "@/components/Pagination";
import { getMeetings, getMeetingsTotalPages } from "@/lib/meetings-db";

export const dynamic = "force-dynamic";

interface MeetingsPageProps {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}

export default async function MeetingsPage({ searchParams }: MeetingsPageProps) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams?.query ?? "";
  const currentPage = Number(resolvedSearchParams?.page) || 1;
  const [meetings, totalPages] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
  ]);

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
          Meeting Archive
        </p>
        <h1 className="mt-3 text-4xl font-bold text-stone-950">Sacrament Meetings</h1>
        <p className="mt-3 max-w-2xl text-stone-700">
          Browse, search, and paginate current and past programs from the database.
        </p>
      </div>

      <div className="mb-8 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <Suspense fallback={<div className="h-12 max-w-md rounded-full bg-stone-100" />}>
          <MeetingSearch />
        </Suspense>
      </div>

      {meetings.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {meetings.map((meeting) => (
            <MeetingCard key={meeting.id} meeting={meeting} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-stone-200 bg-white p-8 text-stone-700 shadow-sm">
          No meetings matched your search.
        </div>
      )}

      <Suspense fallback={null}>
        <Pagination totalPages={totalPages} />
      </Suspense>
    </section>
  );
}
