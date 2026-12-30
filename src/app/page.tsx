import Link from "next/link";
import { ShieldCheck, Users, Wallet, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-10 max-w-xl mx-auto flex flex-col justify-center gap-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          <ShieldCheck className="w-4 h-4" />
          FWF Management System
        </span>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Friends Welfare Foundation
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed">
          সদস্য, অনুদান, এবং তহবিল ব্যবস্থাপনার জন্য মোবাইল-রেসপন্সিভ ড্যাশবোর্ড।
        </p>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <Users className="w-5 h-5 text-slate-700 mb-1" />
            <p className="text-xs font-semibold text-slate-800">Members</p>
            <p className="text-[11px] text-slate-500">Approval & profiles</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <Wallet className="w-5 h-5 text-slate-700 mb-1" />
            <p className="text-xs font-semibold text-slate-800">Funds</p>
            <p className="text-[11px] text-slate-500">Collections & expenses</p>
          </div>
        </div>

        <div className="pt-2 flex flex-col gap-2.5">
          <Link
            href="/login"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white py-3 text-sm font-medium hover:bg-slate-800 transition"
          >
            Login to Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
