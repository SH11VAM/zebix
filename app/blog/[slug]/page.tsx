import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/ui/cta-band";
import { posts, getPost, formatDate } from "@/lib/blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="relative overflow-hidden pt-36 pb-12 md:pt-44">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-brand-blue/15 blur-[120px] dark:bg-brand-blue/20" />
        </div>

        <div className="section-padding max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-black/55 transition-colors hover:text-brand-purple dark:text-white/55 dark:hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>

          <div className="mt-6 flex items-center gap-3 text-sm text-black/50 dark:text-white/50">
            <span className="rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white">
              {post.category}
            </span>
            <span>{formatDate(post.date)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center gap-3">
            <span className={`h-11 w-11 rounded-full bg-gradient-to-br ${post.gradient}`} />
            <div>
              <p className="text-sm font-semibold">{post.author}</p>
              <p className="text-xs text-black/50 dark:text-white/50">ZediaX Team</p>
            </div>
          </div>
        </div>

        <div className="section-padding mt-10 max-w-3xl">
          <div className={`h-56 rounded-3xl bg-gradient-to-br ${post.gradient} md:h-72`}>
            <div className="h-full w-full rounded-3xl opacity-30 [background-image:radial-gradient(circle_at_25%_25%,white,transparent_45%)]" />
          </div>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-black/70 dark:text-white/70 md:text-lg md:leading-relaxed">
            <p className="text-xl font-medium text-black dark:text-white">{post.excerpt}</p>
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="section-padding py-16 md:py-24">
        <h2 className="text-2xl font-semibold tracking-tight">Keep reading</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl glass transition-shadow hover:shadow-2xl hover:shadow-brand-purple/10"
            >
              <div className={`relative h-32 bg-gradient-to-br ${p.gradient}`}>
                <span className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                  {p.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold leading-snug">{p.title}</h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple transition-all group-hover:gap-2.5 dark:text-cyan-300">
                  Read <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
