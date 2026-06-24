import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Services } from "@/components/sections/services";
import { WhyChoose } from "@/components/sections/why-choose";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { Process } from "@/components/sections/process";
import { Industries } from "@/components/sections/industries";
import { Testimonials } from "@/components/sections/testimonials";
import { Technologies } from "@/components/sections/technologies";
import { FinalCta } from "@/components/sections/final-cta";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ZediaX",
  url: "https://zediax.com",
  description:
    "ZediaX is a full-service digital marketing agency helping brands digitalize and grow with SEO, paid advertising, social media, content, and data-driven campaigns that deliver measurable ROI.",
  serviceType: [
    "Search Engine Optimization",
    "Paid Advertising",
    "Social Media Marketing",
    "Content Marketing",
    "Conversion Rate Optimization",
  ],
  sameAs: [
    "https://twitter.com/zediax",
    "https://www.linkedin.com/company/zediax",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustedBy />
      <Services />
      <WhyChoose />
      <FeaturedProducts />
      <Process />
      <Industries />
      <Testimonials />
      <Technologies />
      <FinalCta />
    </>
  );
}
