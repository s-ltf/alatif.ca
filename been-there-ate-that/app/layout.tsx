import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { Toaster } from "sonner";
import { Geist } from "next/font/google";
import { RegisterSW } from "@/components/register-sw";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Been There, Ate That",
  description: "Our team's restaurant receipts, ratings and food suggestions.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/logo.svg" },
};

export const viewport: Viewport = { themeColor: "#ea580c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        <header className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 px-4 h-14">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            {/* Logo slot: replace /public/logo.svg with the real logo */}
            <Image src="/logo.svg" alt="" width={28} height={28} />
            Been There, Ate That
          </Link>
        </header>
        <main className="flex-1 w-full max-w-2xl mx-auto p-4">{children}</main>
        <Toaster richColors position="top-center" />
        <RegisterSW />
      </body>
    </html>
  );
}
