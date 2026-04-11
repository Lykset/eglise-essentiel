import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import Link from 'next/link';

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return (
      <div className="text-center py-10">
        <p>Vous devez être connecté</p>
        <Link href="/login" className="text-blue-600">Se connecter</Link>
      </div>
    );
  }
  
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tableau de bord</h1>
      <p className="text-gray-600 mb-6">Bienvenue, {session?.user?.name} !</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/member/directory" className="border p-4 rounded-lg shadow text-center hover:shadow-md transition">
          <div className="text-3xl mb-2">👥</div>
          <div className="font-semibold">Annuaire</div>
          <div className="text-sm text-gray-500">Voir les membres</div>
        </Link>
        <Link href="/member/messages" className="border p-4 rounded-lg shadow text-center hover:shadow-md transition">
          <div className="text-3xl mb-2">💬</div>
          <div className="font-semibold">Messagerie</div>
          <div className="text-sm text-gray-500">Lire vos messages</div>
        </Link>
        <Link href="/member/documents" className="border p-4 rounded-lg shadow text-center hover:shadow-md transition">
          <div className="text-3xl mb-2">📄</div>
          <div className="font-semibold">Documents</div>
          <div className="text-sm text-gray-500">Ressources partagées</div>
        </Link>
        <Link href="/member/profile" className="border p-4 rounded-lg shadow text-center hover:shadow-md transition">
          <div className="text-3xl mb-2">👤</div>
          <div className="font-semibold">Mon profil</div>
          <div className="text-sm text-gray-500">Modifier mes infos</div>
        </Link>
      </div>
    </div>
  );
}
