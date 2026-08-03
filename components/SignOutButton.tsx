import { signOutOfPlanner } from "@/lib/auth-actions";

export default function SignOutButton() {
  return (
    <form action={signOutOfPlanner}>
      <button
        type="submit"
        className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-emerald-700 hover:text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
      >
        Sign out
      </button>
    </form>
  );
}
