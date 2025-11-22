import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "موسوعة الفتاوى",
  description:
    "منصة إلكترونية عربية لاستعراض الفتاوى الإسلامية وإرسال الأسئلة الشرعية بسهولة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-sans antialiased bg-[#f4fbf6]`}>
        {children}
      </body>
    </html>
  );
}
