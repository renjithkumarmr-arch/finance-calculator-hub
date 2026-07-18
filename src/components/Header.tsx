import Link from "next/link";
import { Calculator } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-white/90 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-950">
          <span className="rounded-xl bg-emerald-600 p-2 text-white"><Calculator size={20} /></span>
          Finance Calculator Hub
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/">Home</Link>
          <Link href="/articles">Articles</Link>
          <Link href="/#calculators">Calculators</Link>
        </nav>
      </div>
    </header>
  );
}
