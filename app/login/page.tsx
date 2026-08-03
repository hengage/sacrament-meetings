import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Leader Sign In",
  description: "Sign in to manage Cedar Hills Ward sacrament meeting plans.",
};

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-6 py-12">
      <section className="w-full rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
          Bishopric Access
        </p>
        <h1 className="mt-3 text-3xl font-bold text-stone-950">Sign in</h1>
        <p className="mt-3 text-stone-700">
          Ward leaders can sign in to create, edit, and maintain sacrament
          meeting plans.
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
