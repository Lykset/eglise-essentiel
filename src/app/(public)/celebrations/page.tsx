'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Celebrations() {
  const [showLiveModal, setShowLiveModal] = useState(false);
  const [isLive, setIsLive] = useState(false); // À activer quand il y a un vrai live

  return (
    <div>
      {/* Alerte live */}
      {isLive && (
        <div className="fixed top-16 left-0 right-0 bg-red-600 text-white text-center py-3 z-50">
          <p className="text-sm">
            EN DIRECT - Culte en cours
            <button
              onClick={() => setShowLiveModal(true)}
              className="ml-4 underline font-medium"
            >
              Regarder maintenant
            </button>
          </p>
        </div>
      )}

      {/* Header */}
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Célébrations</h1>
          <p className="text-xl text-gray-300">Venez célébrer avec nous</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Horaires */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center mb-8">
            <h2 className="text-2xl font-bold mb-4 text-[#0a2540]">Culte dominical</h2>
            <p className="text-3xl font-bold text-[#0a2540] mb-2">10h00 - 12h00</p>
            <p className="text-gray-600">Accueil dès 9h30</p>
            <p className="text-gray-600 mt-4">Église Essentiel, Nouméa</p>
          </div>

          {/* Informations pratiques */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-3 text-[#0a2540]">Accès</h3>
              <p className="text-gray-600">Parking gratuit disponible</p>
              <p className="text-gray-600">Accès personnes à mobilité réduite</p>
              <p className="text-gray-600">Transport : arrêt "Église"</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-3 text-[#0a2540]">Accueil</h3>
              <p className="text-gray-600">Une équipe vous attend</p>
              <p className="text-gray-600">Café offert après le culte</p>
              <p className="text-gray-600">Accueil des enfants</p>
            </div>
          </div>

          {/* Carte */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Nous trouver</h2>
            <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
              <span className="text-gray-400">[Carte interactive]</span>
            </div>
          </div>

          {/* Diffusion en ligne */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Diffusion en ligne</h2>
            <p className="text-gray-600 mb-6">
              Vous ne pouvez pas vous déplacer ? Rejoignez-nous en direct.
            </p>
            {isLive ? (
              <button
                onClick={() => setShowLiveModal(true)}
                className="bg-red-600 text-white px-8 py-3 rounded font-medium hover:bg-red-700 transition"
              >
                Regarder le direct
              </button>
            ) : (
              <Link href="#" className="inline-block bg-[#0a2540] text-white px-8 py-3 rounded font-medium hover:bg-[#1a3a5a] transition">
                Voir les replays
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Modal Live */}
      {showLiveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-bold text-[#0a2540]">Culte en direct</h2>
              <button
                onClick={() => setShowLiveModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center">
              <p className="text-gray-500">[Intégration YouTube Live]</p>
            </div>
            <div className="p-4">
              <p className="text-gray-600">Rejoignez-nous pour ce moment de partage.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}