import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/kantumruy-pro";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suy Piseth — Full-Stack Web Developer | piseth.dev",
  description:
    "Full-Stack Web Developer in Phnom Penh, Cambodia building production web platforms across Java Spring Boot, PHP Laravel, React.js, Next.js, and reliable Linux VPS & Cloud Deployment.",
  keywords: [
    "Suy Piseth",
    "piseth.dev",
    "Full-Stack Web Developer",
    "Phnom Penh",
    "Cambodia",
    "Java Spring Boot",
    "PHP Laravel",
    "Next.js",
    "React.js",
    "TypeScript",
    "PostgreSQL",
    "KHQR",
    "ABA PayWay",
    "Linux VPS",
  ],
  openGraph: {
    title: "Suy Piseth — Full-Stack Web Developer | piseth.dev",
    description:
      "End-to-end web engineering across Java Spring Boot, PHP Laravel, React.js, Next.js, and VPS & Cloud Deployment. Based in Phnom Penh, Cambodia.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('color-scheme');
    var meta = document.querySelector('meta[name="color-scheme"]');
    var value = (stored === 'light' || stored === 'dark') ? stored : 'light dark';
    if (meta) meta.setAttribute('content', value);
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = value === 'dark' || (value === 'light dark' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col selection:bg-[#2563EB]/20 selection:text-[#2563EB]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
