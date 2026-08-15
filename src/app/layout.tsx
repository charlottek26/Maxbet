import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { WalletProvider } from "@/lib/WalletContext";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Maxbet - AI-Powered Prediction Market",
  description:
    "Decentralized prediction market powered by AI consensus on GenLayer. Predict anything, bet with GEN, resolved by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link
          href="https://fonts.googleapis.com/css2?family=SUSE+Mono:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <WalletProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                zIndex: 9999,
              },
            }}
          />
          <Header />
          <main className="relative z-10 container mx-auto max-w-7xl px-4 py-8">
            {children}
          </main>
        </WalletProvider>
      </body>
    </html>
  );
}
