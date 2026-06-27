import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { BlogList } from "@/components/blog-list";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on SEO, paid advertising, social media, content, and growth marketing from the ZediaX team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The ZediaX blog"
        title="Growth insights worth your time"
        description="Practical, no-fluff thinking on SEO, paid media, content, and the strategy behind durable online growth."
      />
      <BlogList posts={posts} />
      <CtaBand
        title="Want this growth for your brand?"
        description="Reading is great — results are better. Book a free audit and let's build your plan."
      />
    </>
  );
}
