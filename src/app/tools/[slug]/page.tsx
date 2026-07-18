import Link from "next/link";
import { notFound } from "next/navigation";
import { DecisionToolForm } from "@/components/DecisionToolForm";
import { decisionTools, getDecisionToolByKey } from "@/data/decisionTools";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return decisionTools.map((tool) => ({
    slug: tool.key,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const tool = getDecisionToolByKey(slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
    };
  }

  return {
    title: `${tool.title} | Finance Decision Hub`,
    description: tool.description,
  };
}

export default async function DecisionToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getDecisionToolByKey(slug);

  if (!tool) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        {/* Fixed the broken Link below */}
        <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">
          ← Back to all decision tools
        </Link>

        <section className="mt-6 rounded-3xl bg-slate-950 p-8 text-white">
          <p className="text-sm font-bold text-emerald-300">
            {tool.category}
          </p>

          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight md:text-5xl">
            {tool.title}
          </h1>

          <p className="mt-4 max-w-3xl text-slate-300">
            {tool.description}
          </p>
        </section>

        <section className="mt-8">
          <DecisionToolForm tool={tool} />
        </section>
      </main>

      <Footer />
    </>
  );
}