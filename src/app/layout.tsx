import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmad Ali | React Native, Full-Stack & AI Engineer",
  description:
    "Portfolio of Ahmad Ali, Frankfurt-based React Native Developer, Full-Stack Developer and Generative AI Engineer specializing in mobile apps, scalable backends, and AI-powered products.",
  keywords: [
    "Ahmad Ali",
    "React Native Developer Germany",
    "React Native Engineer",
    "Full Stack Developer Germany",
    "Software Engineer Frankfurt",
    "Generative AI Engineer",
    "LLM Engineer",
    "Mobile App Developer",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "FastAPI",
    "Python",
    "OpenAI",
    "RAG",
    "AI Developer Germany",
  ],
  authors: [{ name: "Ahmad Ali" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}