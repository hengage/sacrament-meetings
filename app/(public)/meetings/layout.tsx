import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meetings",
  description:
    "Browse, search, and paginate Cedar Hills Ward sacrament meeting programs.",
};

export default function PublicMeetingsLayout({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto w-full max-w-6xl px-6 py-10">{children}</main>;
}
