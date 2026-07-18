import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data/articles";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 md:px-8">
        <Link href="/articles" className="text-sm font-semibold text-emerald-700">Back to articles</Link>
        <article className="mt-6 rounded-3xl border bg-white p-8 shadow-sm">
          <h1 className="text-4xl font-black text-slate-950">{article.title}</h1>
          <p className="mt-4 text-slate-600">{article.description}</p>
          <div className="mt-8 space-y-6 text-slate-700">
            <section>
              <h2 className="text-xl font-bold text-slate-950">Suggested outline</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>What this topic means</li>
                <li>Why it matters for Indian users</li>
                <li>Simple example calculation</li>
                <li>Common mistakes to avoid</li>
                <li>When to consult a qualified advisor</li>
              </ul>
            </section>
            <section className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
              Add full article content here. For production, use MDX files or a CMS.
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
