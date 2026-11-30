import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swasti Swain | AI & Machine Learning Portfolio",
  description: "AI, machine learning and data projects by Swasti Swain.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
