import Link from "next/link";
import { ArrowRight, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { calculators } from "@/data/calculators";
import { CalculatorGrid } from "@/components/CalculatorGrid";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="font-semibold text-emerald-300">Finance Calculator Hub</p>
              <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">Build smarter money decisions with simple calculators.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                SIP, EMI, GST, tax, retirement, goal planning and more calculators in one fast website.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/calculators/sip" className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-bold text-white transition hover:bg-emerald-400">
                  Start with SIP <ArrowRight size={18} />
                </Link>
                <Link href="/articles" className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-3 font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20">
                  Read Articles
                </Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[{ icon: Zap, title: "Fast MVP", text: "No backend needed in v1" }, { icon: Smartphone, title: "Responsive", text: "Works on mobile and desktop" }, { icon: ShieldCheck, title: "Disclaimer Ready", text: "Clear user guidance included" }].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
                    <Icon className="text-emerald-300" />
                    <h3 className="mt-4 font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-300">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-semibold text-emerald-700">All calculators</p>
              <h2 className="mt-2 text-3xl font-black text-slate-950">Choose a calculator</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">Each calculator has a dedicated SEO route and reusable formula logic for easy expansion.</p>
          </div>
          <CalculatorGrid calculators={calculators} />
        </section>
      </main>
      <Footer />
    </>
  );
}
