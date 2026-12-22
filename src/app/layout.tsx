import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "Ghumo Indiaa | Journey Your Dream Destination",
    template: "%s | Ghumo Indiaa",
  },
  description:
    "Explore Delhi, Agra and Rajasthan with Ghumo Indiaa. Discover destinations, browse tour packages and plan your next adventure.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
