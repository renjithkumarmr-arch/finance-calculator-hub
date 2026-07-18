import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data/articles";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) notFound();

  return (
    <>
      <Header/>
      <main className="mx-auto max-w-3xl px-4 py-10 md:px-8">
        <Link className="text-sm text-slate-500 hover:text-slate-900" href="/articles">
          ← Back to articles
        </Link>
        <article className="mt-6 rounded-3xl border bg-white p-8 shadow-sm">
          <h1 className="text-4xl font-black text-slate-950">{article.title}</h1>
          <p className="mt-4 text-slate-600">{article.description}</p>
        </article>
      </main>
      <Footer/>
    </>
  );
}