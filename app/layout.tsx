import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://zediax.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ZediaX — Digital Marketing Agency for Digitalization & Growth",
    template: "%s · ZediaX",
  },
  description:
    "ZediaX is a full-service digital marketing agency helping brands digitalize and grow with SEO, paid advertising, social media, content, and data-driven campaigns that deliver measurable ROI.",
  keywords: [
    "digital marketing agency",
    "SEO",
    "PPC",
    "paid advertising",
    "social media marketing",
    "content marketing",
    "conversion rate optimization",
    "growth marketing",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "ZediaX — Digital Marketing & Growth Agency",
    description:
      "Grow your brand online with SEO, paid ads, social, content, and data-driven campaigns that deliver measurable ROI.",
    siteName: "ZediaX",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZediaX — Digital Marketing & Growth Agency",
    description:
      "SEO, paid ads, social, content, and data-driven campaigns that deliver measurable ROI.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="font-sans antialiased overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
