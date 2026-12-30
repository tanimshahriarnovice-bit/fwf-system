import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import { SignOutButton } from "@/components/SignOutButton";
import { ShieldCheck, Clock, UserCheck } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, status, full_name")
    .eq("id", user.id)
    .single();

  const isApproved = profile?.status === "approved";

  return (
    <main className="min-h-screen px-4 py-8 max-w-2xl mx-auto space-y-5">
      <header className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div>
          <p className="text-xs text-slate-500">FWF Dashboard</p>
          <h1 className="text-base font-bold text-slate-900">
            {profile?.full_name || user.email}
          </h1>
        </div>
        <SignOutButton />
      </header>

      {!isApproved ? (
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-amber-800 font-semibold text-sm">
            <Clock className="w-4 h-4" />
            Approval Pending
          </div>
          <p className="text-xs text-amber-700 leading-relaxed">
            তোমার অ্যাকাউন্ট এখনো অ্যাপ্রুভ হয়নি। অ্যাডমিনের অনুমোদনের পর পূর্ণ অ্যাক্সেস পাবে।
          </p>
        </section>
      ) : (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-xs font-medium">
            <ShieldCheck className="w-4 h-4" />
            {profile?.role || "member"} · approved
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            স্বাগতম, Friends Welfare Foundation-এ
          </h2>
          <p className="text-xs text-slate-600">
            User ID: <span className="font-mono">{user.id}</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
              <UserCheck className="w-5 h-5 text-slate-700 mb-1.5" />
              <p className="text-sm font-semibold text-slate-900">Member Access</p>
              <p className="text-xs text-slate-500 mt-0.5">
                অ্যাকাউন্ট ভেরিফায়েড ও সক্রিয় আছে।
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
