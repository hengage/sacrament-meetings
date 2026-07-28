"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface MeetingSearchProps {
  placeholder?: string;
}

export default function MeetingSearch({ placeholder = "Search by speaker, leader, or type" }: MeetingSearchProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    params.set("page", "1");

    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }

    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <label className="block max-w-md">
      <span className="sr-only">Search meetings</span>
      <input
        aria-label="Search meetings"
        className="w-full rounded-full border border-stone-300 bg-white px-5 py-3 text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        defaultValue={searchParams.get("query")?.toString()}
        onChange={(event) => handleSearch(event.target.value)}
        placeholder={placeholder}
        type="search"
      />
    </label>
  );
}
