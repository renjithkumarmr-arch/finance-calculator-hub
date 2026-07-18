import Link from "next/link";

export default function AskPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link className="text-sm text-slate-500 hover:text-slate-900" href="/">
          ← Back to home
        </Link>

        <section className="mt-6 rounded-3xl bg-slate-950 p-8 text-white">
          <p className="text-sm font-bold text-emerald-300">
            AI Financial Assistant
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight">
            Ask your money question
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            This assistant will help users understand finance decisions in
            simple language. In this first version, we will keep it as a clean
            placeholder page and later connect it with AI.
          </p>

          <div className="mt-8 rounded-2xl bg-white/10 p-5">
            <p className="text-sm font-semibold text-slate-300">
              Coming soon
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-200">
              <li>Ask questions like “Should I prepay my loan?”</li>
              <li>Understand SIP, SWP, EMI and retirement planning</li>
              <li>Compare financial decisions in simple terms</li>
              <li>Generate WhatsApp-friendly summaries</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}