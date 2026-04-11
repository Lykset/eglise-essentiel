import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Église Essentiel",
  description: "Site officiel de l'Église Essentiel en Nouvelle-Calédonie",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          <main className="min-h-screen bg-gray-50">
            {children}
          </main>
          <footer className="bg-[#0a2540] text-gray-400 py-12">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-white font-bold mb-4">Église Essentiel</h3>
                  <p className="text-sm">Une communauté chrétienne en Nouvelle-Calédonie</p>
                </div>
                <div>
                  <h3 className="text-white font-bold mb-4">Contact</h3>
                  <p className="text-sm">contact@eglise-essentiel.nc</p>
                  <p className="text-sm">Nouméa, Nouvelle-Calédonie</p>
                </div>
                <div>
                  <h3 className="text-white font-bold mb-4">Culte</h3>
                  <p className="text-sm">Dimanche à 10h00</p>
                  <p className="text-sm">Église Essentiel, Nouméa</p>
                </div>
              </div>
              <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs">
                &copy; {new Date().getFullYear()} Église Essentiel. Tous droits réservés.
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}