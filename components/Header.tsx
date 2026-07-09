import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="border-b border-stone-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="space-y-1">
          <span className="block text-2xl font-bold tracking-tight text-stone-950">
            Cedar Hills Ward
          </span>
          <span className="block text-sm text-stone-600">{today}</span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
