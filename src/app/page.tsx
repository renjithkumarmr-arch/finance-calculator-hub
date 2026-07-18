import Link from "next/link";
import { decisionTools } from "@/data/decisionTools";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <section className="bg-slate-950 px-4 py-16 text-white md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-5xl">
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">
                Finance Decision Hub
              </p>

              <h1 className="mt-4 text-5xl font-black tracking-tight md:text-7xl">
                Plan Better. Borrow Smarter. Invest Wisely.
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
                Stop using calculators only for numbers. Use decision tools to
                compare, plan and understand what your money choices really mean.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/ask" className="rounded-full bg-emerald-600 px-6 py-3 font-bold hover:bg-emerald-700">
                  Ask Finance AI
                </Link>

                <a href="#tools" className="rounded-full bg-slate-800 px-6 py-3 font-bold hover:bg-slate-700">
                  Explore Decision Tools
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="tools" className="px-4 py-12 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
                  Decision Tools
                </p>

                <h2 className="mt-2 text-4xl font-black text-slate-950">
                  10 tools people will actually share
                </h2>
              </div>

              <p className="max-w-2xl text-slate-600">
                Compare loans, SIPs, salary offers, retirement plans, FIRE goals,
                car affordability and rent vs buy decisions.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {decisionTools.map((tool) => (
                <Link key={tool.key} href={`/tools/${tool.key}`} className="group rounded-3xl border p-8 hover:border-emerald-600">
                  <p className="text-sm font-bold text-emerald-600">
                    {tool.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-black text-slate-950 group-hover:text-emerald-700">
                    {tool.shortTitle}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {tool.description}
                  </p>

                  <p className="mt-5 text-sm font-black text-slate-950">
                    Open tool →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-16 md:px-8">
          <div className="mx-auto max-w-7xl rounded-3xl bg-emerald-50 p-8">
            <h2 className="text-3xl font-black text-slate-950">
              Why this is different
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <div className="rounded-3xl bg-white p-6">
                <h3 className="font-black text-slate-950">Decision-first</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The platform helps users make financial decisions, not just calculate numbers.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-6">
                <h3 className="font-black text-slate-950">India-focused</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Built around Indian users, Indian salaries, Indian loans and Indian planning needs.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-6">
                <h3 className="font-black text-slate-950">Shareable results</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Every result is designed to be useful, memorable and easy to share.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}