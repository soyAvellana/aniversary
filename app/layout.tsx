import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dos años juntas 💙",
  description: "Una pequeña historia de amor solo para nosotras.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
