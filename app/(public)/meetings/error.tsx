'use client';

import Link from "next/link";
import { useEffect } from "react";

export default function MeetingsError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Meetings route error", error);
  }, [error]);

  return (
    <section className="rounded-3xl border border-red-200 bg-red-50 p-8 text-red-950">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-700">
        Something went wrong
      </p>
      <h1 className="mt-3 text-3xl font-bold">Unable to load meetings</h1>
      <p className="mt-4 max-w-2xl text-red-800">
        The meeting planner hit an unexpected problem. You can try loading this
        route again or return to the meetings list.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => unstable_retry()}
          className="rounded-full bg-red-700 px-5 py-2 text-sm font-bold text-white transition hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
        >
          Try Again
        </button>
        <Link
          href="/meetings"
          className="rounded-full border border-red-300 bg-white px-5 py-2 text-sm font-bold text-red-800 transition hover:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
        >
          Back to meetings
        </Link>
      </div>
    </section>
  );
}
