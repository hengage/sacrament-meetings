"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
  totalPages: number;
}

export default function Pagination({ totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  function createPageURL(pageNumber: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(pageNumber));
    return `${pathname}?${params.toString()}`;
  }

  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center gap-3 text-sm font-semibold">
      {currentPage > 1 ? (
        <Link
          href={createPageURL(currentPage - 1)}
          className="rounded-full border border-emerald-700 px-4 py-2 text-emerald-800 hover:bg-emerald-50"
        >
          Previous
        </Link>
      ) : null}
      <span className="rounded-full bg-stone-100 px-4 py-2 text-stone-700">
        Page {currentPage} of {totalPages}
      </span>
      {currentPage < totalPages ? (
        <Link
          href={createPageURL(currentPage + 1)}
          className="rounded-full border border-emerald-700 px-4 py-2 text-emerald-800 hover:bg-emerald-50"
        >
          Next
        </Link>
      ) : null}
    </nav>
  );
}
