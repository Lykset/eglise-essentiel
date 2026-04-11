'use client';
import { useState } from 'react';
import Link from 'next/link';

const resources = [
  { id: 1, title: "La foi qui transforme", type: "video", duration: "1:23", speaker: "Pasteur Boniface", date: "2026-03-20" },
  { id: 2, title: "Méditation du matin", type: "audio", duration: "2:15", speaker: "Frère Jean", date: "2026-03-18" },
  { id: 3, title: "Témoignage de la semaine", type: "video", duration: "0:58", speaker: "Sœur Marie", date: "2026-03-15" },
  { id: 4, title: "Verset du jour", type: "audio", duration: "0:45", speaker: "Équipe", date: "2026-03-14" },
];

export default function Resources() {
  const [filter, setFilter] = useState<'all' | 'video' | 'audio'>('all');

  const filtered = filter === 'all' ? resources : resources.filter(r => r.type === filter);

  return (
    <div>
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Ressources spirituelles</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Des contenus courts pour nourrir votre foi au quotidien
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Recherche */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Rechercher un message, un prédicateur..."
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540] focus:border-transparent"
            />
          </div>

          {/* Filtres */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === 'all' 
                  ? 'bg-[#0a2540] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setFilter('video')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === 'video' 
                  ? 'bg-[#0a2540] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Vidéos
            </button>
            <button
              onClick={() => setFilter('audio')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === 'audio' 
                  ? 'bg-[#0a2540] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Audios
            </button>
          </div>

          {/* Dernier message */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden mb-8">
            <div className="bg-gray-300 h-48 flex items-center justify-center">
              <button className="bg-black/50 w-14 h-14 rounded-full flex items-center justify-center hover:bg-black/70 transition">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-500 mb-2">Dernier message</p>
              <h2 className="text-xl font-bold mb-2 text-[#0a2540]">La foi qui transforme</h2>
              <p className="text-gray-600">Pasteur Boniface • 25 mars 2026</p>
              <button className="mt-4 text-[#0a2540] font-medium hover:underline">
                Voir le teaser →
              </button>
            </div>
          </div>

          {/* Liste des ressources */}
          <h2 className="text-xl font-bold mb-6 text-[#0a2540]">Dernières ressources</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map(resource => (
              <div key={resource.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition">
                <div className="bg-gray-100 h-32 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-6 border-t-transparent border-l-10 border-l-gray-600 border-b-6 border-b-transparent ml-1"></div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-1 text-[#0a2540]">{resource.title}</h3>
                  <p className="text-xs text-gray-500 mb-2">{resource.speaker} • {resource.duration}</p>
                  <button className="text-sm text-[#0a2540] font-medium hover:underline">
                    {resource.type === 'video' ? 'Voir →' : 'Écouter →'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Lien vers contenu complet */}
          <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg text-center">
            <p className="text-gray-600 mb-4">
              Retrouvez toutes nos prédications complètes sur notre chaîne YouTube
            </p>
            <Link href="#" className="text-[#0a2540] font-medium hover:underline">
              Accéder à la chaîne YouTube →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}