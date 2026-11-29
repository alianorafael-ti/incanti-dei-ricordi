import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Incanto dei Ricordi | by Click Simples",
    template: "%s | Incanto dei Ricordi",
  },
  description:
    "Transformamos sentimentos, histórias e momentos especiais em experiências digitais inesquecíveis.",
  applicationName: "Incanto dei Ricordi",
  icons: {
    icon: "/brand/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}