'use client';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function AuthStatus() {
  const { data: session, status } = useSession();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex flex-wrap gap-6 text-sm">
        <Link href="/" className="hover:text-gray-300 transition">Accueil</Link>
        <Link href="/about" className="hover:text-gray-300 transition">Qui sommes-nous</Link>
        <Link href="/departments" className="hover:text-gray-300 transition">Départements</Link>
        <Link href="/events" className="hover:text-gray-300 transition">Événements</Link>
        <Link href="/resources" className="hover:text-gray-300 transition">Ressources</Link>
        <Link href="/contact" className="hover:text-gray-300 transition">Contact</Link>
        <Link href="/login" className="hover:text-gray-300 transition">Connexion</Link>
      </div>
    );
  }

  if (session) {
    return (
      <div className="flex flex-wrap items-center gap-6 text-sm">
        <Link href="/" className="hover:text-gray-300 transition">Accueil</Link>
        <Link href="/about" className="hover:text-gray-300 transition">Qui sommes-nous</Link>
        <Link href="/departments" className="hover:text-gray-300 transition">Départements</Link>
        <Link href="/events" className="hover:text-gray-300 transition">Événements</Link>
        <Link href="/resources" className="hover:text-gray-300 transition">Ressources</Link>
        <Link href="/contact" className="hover:text-gray-300 transition">Contact</Link>
        <Link href="/member/dashboard" className="hover:text-gray-300 transition">
          Mon compte
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition"
        >
          Déconnexion
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6 text-sm">
      <Link href="/" className="hover:text-gray-300 transition">Accueil</Link>
      <Link href="/about" className="hover:text-gray-300 transition">Qui sommes-nous</Link>
      <Link href="/departments" className="hover:text-gray-300 transition">Départements</Link>
      <Link href="/events" className="hover:text-gray-300 transition">Événements</Link>
      <Link href="/resources" className="hover:text-gray-300 transition">Ressources</Link>
      <Link href="/contact" className="hover:text-gray-300 transition">Contact</Link>
      <Link href="/login" className="hover:text-gray-300 transition">Connexion</Link>
    </div>
  );
}