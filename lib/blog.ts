export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  gradient: string;
  content: string[];
};

export const categories = [
  "All",
  "SEO",
  "Paid Ads",
  "Social Media",
  "Content",
  "Analytics",
  "Strategy",
];

export const posts: BlogPost[] = [
  {
    slug: "seo-trends-2026",
    title: "SEO in 2026: How to Win the AI-Powered Search Era",
    excerpt:
      "Search is changing fast. Here's how to keep your brand visible as AI overviews and zero-click results reshape organic traffic.",
    category: "SEO",
    date: "2026-06-12",
    readTime: "7 min read",
    author: "Aisha Khan",
    gradient: "from-brand-blue to-brand-cyan",
    content: [
      "Search engines are no longer just ten blue links. AI-generated overviews now sit above traditional results, and users increasingly get answers without clicking through. For brands, that means the definition of 'ranking' is evolving.",
      "The winners in 2026 focus on topical authority, structured data, and content that directly answers the questions your customers ask. Thin, keyword-stuffed pages are invisible to AI systems that prioritize genuine expertise.",
      "Our recommendation: build deep content clusters around your core topics, mark everything up with schema, and obsess over the experience real humans have on the page. Rankings follow relevance — and relevance follows usefulness.",
    ],
  },
  {
    slug: "scaling-meta-ads-profitably",
    title: "Scaling Meta Ads Profitably Without Burning Budget",
    excerpt:
      "More spend doesn't always mean more revenue. A practical framework for scaling paid social while protecting your ROAS.",
    category: "Paid Ads",
    date: "2026-05-28",
    readTime: "6 min read",
    author: "Marcus Reyes",
    gradient: "from-brand-purple to-brand-blue",
    content: [
      "The fastest way to destroy a profitable ad account is to scale it too quickly. When you double budgets overnight, the algorithm re-enters its learning phase and efficiency drops.",
      "Instead, scale in measured increments — 20% every few days — while you feed the account a steady stream of fresh creative. Creative is the single biggest lever in paid social today.",
      "Pair that with strong post-click experiences and lifecycle email, and you turn one-time buyers into repeat revenue. Profitable scale is a system, not a single setting.",
    ],
  },
  {
    slug: "content-engine-that-compounds",
    title: "Building a Content Engine That Compounds",
    excerpt:
      "One-off blog posts won't move the needle. Here's how to build a content system that grows traffic month after month.",
    category: "Content",
    date: "2026-05-10",
    readTime: "8 min read",
    author: "Aisha Khan",
    gradient: "from-brand-cyan to-brand-purple",
    content: [
      "Most content marketing fails because it's treated as a campaign instead of an engine. A real engine has inputs (research), a process (production), and outputs (distribution) that run on repeat.",
      "Start with a keyword and intent map, then build topic clusters that interlink. Each new piece strengthens the others, and your authority compounds over time.",
      "Distribution matters as much as creation. Repurpose every long-form piece into social, email, and video — meet your audience wherever they already are.",
    ],
  },
  {
    slug: "attribution-that-actually-works",
    title: "Marketing Attribution That Actually Works",
    excerpt:
      "Last-click is lying to you. A clear-eyed look at measuring what really drives revenue across channels.",
    category: "Analytics",
    date: "2026-04-22",
    readTime: "6 min read",
    author: "Sarah Chen",
    gradient: "from-brand-blue to-brand-purple",
    content: [
      "Last-click attribution gives all the credit to the final touchpoint — usually branded search or direct. It systematically undervalues the channels that create demand in the first place.",
      "A blended approach combines platform data, modeled conversions, and incrementality testing. No single tool tells the whole truth, so triangulate.",
      "The goal isn't a perfect number — it's better decisions. Measure enough to confidently shift budget toward what grows the business.",
    ],
  },
  {
    slug: "high-converting-landing-pages",
    title: "Anatomy of a High-Converting Landing Page",
    excerpt:
      "Traffic is expensive. Make every visit count with landing pages engineered around a single, clear decision.",
    category: "Strategy",
    date: "2026-04-05",
    readTime: "5 min read",
    author: "Marcus Reyes",
    gradient: "from-brand-purple to-brand-cyan",
    content: [
      "A great landing page does one job: it helps the visitor make one decision. Every headline, image, and button should push toward that single action.",
      "Lead with the outcome, not the feature. Visitors care about what changes for them, so make the benefit obvious in the first five seconds.",
      "Then remove friction — fewer form fields, clear proof, fast load times. Conversion rate optimization is mostly the art of subtraction.",
    ],
  },
  {
    slug: "organic-social-still-matters",
    title: "Why Organic Social Still Matters in a Paid World",
    excerpt:
      "Paid gets the clicks, but organic builds the brand. How to balance both for durable, lower-cost growth.",
    category: "Social Media",
    date: "2026-03-18",
    readTime: "5 min read",
    author: "Aisha Khan",
    gradient: "from-brand-cyan to-brand-blue",
    content: [
      "It's tempting to pour everything into paid because the results are immediate and measurable. But brands built only on ads rent their audience — they never own it.",
      "Organic social is where you build trust, personality, and community. It also fuels paid: your best-performing ads are often just amplified organic winners.",
      "Treat organic as your brand's R&D lab. Test messages there, then put budget behind what resonates.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
