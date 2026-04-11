import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <div>
      {/* Hero section */}
      <section className="bg-gradient-to-r from-[#0a2540] to-[#1a3a5a] text-white">
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Église Essentiel
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
            Une communauté chrétienne en Nouvelle-Calédonie, ouverte à tous
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/celebrations" 
              className="bg-white text-[#0a2540] px-8 py-3 rounded font-medium hover:bg-gray-100 transition"
            >
              Venir au culte
            </Link>
            <Link 
              href="/about" 
              className="border border-white text-white px-8 py-3 rounded font-medium hover:bg-white/10 transition"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* Prochains événements */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#0a2540]">
            Prochains événements
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
              <p className="text-sm text-gray-500 mb-2">30 mars 2026</p>
              <h3 className="text-xl font-bold mb-2 text-[#0a2540]">Culte dominical</h3>
              <p className="text-gray-600">10h00 - Église Essentiel</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
              <p className="text-sm text-gray-500 mb-2">2 avril 2026</p>
              <h3 className="text-xl font-bold mb-2 text-[#0a2540]">Réunion de prière</h3>
              <p className="text-gray-600">19h00 - Salle paroissiale</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
              <p className="text-sm text-gray-500 mb-2">12 avril 2026</p>
              <h3 className="text-xl font-bold mb-2 text-[#0a2540]">Week-end jeunesse</h3>
              <p className="text-gray-600">Inscriptions ouvertes</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link href="/events" className="text-[#0a2540] font-medium hover:underline">
              Voir tous les événements →
            </Link>
          </div>
        </div>
      </section>

      {/* Nos ministères */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#0a2540]">
            Nos ministères
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Essentiel Youth", desc: "Jeunesse" },
              { name: "École du samedi", desc: "Enfants" },
              { name: "Groupe Mamans", desc: "Femmes" },
              { name: "Groupe Papas", desc: "Hommes" }
            ].map((dept, i) => (
              <Link 
                key={i}
                href={`/departments?dept=${i}`}
                className="bg-white p-6 rounded-lg text-center border border-gray-200 hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-[#0a2540] rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold">
                  {dept.name.charAt(0)}
                </div>
                <h3 className="font-bold text-lg mb-1">{dept.name}</h3>
                <p className="text-gray-500 text-sm">{dept.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ressources */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#0a2540]">
            Ressources spirituelles
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="text-3xl mb-4">📖</div>
              <h3 className="font-bold text-lg mb-2">Prédications</h3>
              <p className="text-gray-600 text-sm mb-4">Retrouvez les enseignements du pasteur</p>
              <Link href="/resources" className="text-[#0a2540] text-sm font-medium hover:underline">
                Voir →
              </Link>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="text-3xl mb-4">🎙️</div>
              <h3 className="font-bold text-lg mb-2">Podcasts</h3>
              <p className="text-gray-600 text-sm mb-4">Écoutez nos méditations</p>
              <Link href="/resources" className="text-[#0a2540] text-sm font-medium hover:underline">
                Voir →
              </Link>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="text-3xl mb-4">📄</div>
              <h3 className="font-bold text-lg mb-2">Articles</h3>
              <p className="text-gray-600 text-sm mb-4">Des réflexions pour votre foi</p>
              <Link href="/resources" className="text-[#0a2540] text-sm font-medium hover:underline">
                Voir →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}