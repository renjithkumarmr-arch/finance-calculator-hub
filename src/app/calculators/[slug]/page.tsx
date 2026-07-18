import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { calculators, getCalculatorByKey } from "@/data/calculators";
import { CalculatorForm } from "@/components/CalculatorForm";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return calculators.map((calculator) => ({
    slug: calculator.key,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculatorByKey(slug);

  if (!calculator) {
    return {
      title: "Calculator Not Found | Finance Calculator Hub",
      description: "The requested calculator was not found.",
    };
  }

  return {
    title: `${calculator.title} | Finance Calculator Hub`,
    description: calculator.description,
  };
}

export default async function CalculatorPage({ params }: PageProps) {
  const { slug } = await params;
  const calculator = getCalculatorByKey(slug);

  if (!calculator) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-8">
          {/* Fixed the missing Link opening tag */}
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">
            ← Back to all calculators
          </Link>

          <div className="mt-6 rounded-3xl bg-slate-950 p-8 text-white">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm font-semibold text-emerald-200">
              {calculator.category}
            </span>

            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              {calculator.title}
            </h1>

            <p className="mt-4 max-w-3xl text-slate-300">
              {calculator.description}
            </p>
          </div>
        </div>

        <CalculatorForm config={calculator} />

        <section className="mt-10 rounded-3xl border bg-white p-6 text-sm leading-7 text-slate-600">
          <h2 className="text-xl font-bold text-slate-950">
            Important note
          </h2>

          <p className="mt-2">
            This calculator provides indicative results only. Real outcomes may
            vary based on market returns, lender policies, tax rules, product
            features and regulatory changes.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}