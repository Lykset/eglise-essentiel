'use client';
import { useState } from 'react';

export default function About() {
  const [activeTab, setActiveTab] = useState<'vision' | 'mission' | 'valeurs'>('vision');

  return (
    <div>
      {/* Header */}
      <div className="bg-[#0a2540] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Qui sommes-nous ?</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Une communauté chrétienne ancrée en Nouvelle-Calédonie, ouverte à tous
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Histoire */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold mb-6 text-[#0a2540]">Notre histoire</h2>
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center mb-6">
            <span className="text-gray-400">[Photo ou vidéo de l'église]</span>
          </div>
          <p className="text-gray-700 leading-relaxed">
            L'Église Essentiel est née d'une vision : créer un lieu où chacun peut grandir dans sa foi,
            trouver sa place et contribuer à la communauté. Depuis notre implantation en Nouvelle-Calédonie,
            nous avons à cœur d'être une famille accueillante et dynamique.
          </p>
        </div>

        {/* Vision / Mission / Valeurs */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="flex border-b mb-8">
            <button
              onClick={() => setActiveTab('vision')}
              className={`px-6 py-3 font-medium transition ${
                activeTab === 'vision' 
                  ? 'border-b-2 border-[#0a2540] text-[#0a2540]' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Vision
            </button>
            <button
              onClick={() => setActiveTab('mission')}
              className={`px-6 py-3 font-medium transition ${
                activeTab === 'mission' 
                  ? 'border-b-2 border-[#0a2540] text-[#0a2540]' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Mission
            </button>
            <button
              onClick={() => setActiveTab('valeurs')}
              className={`px-6 py-3 font-medium transition ${
                activeTab === 'valeurs' 
                  ? 'border-b-2 border-[#0a2540] text-[#0a2540]' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Valeurs
            </button>
          </div>

          <div className="bg-gray-50 rounded-lg p-8">
            {activeTab === 'vision' && (
              <p className="text-gray-700 leading-relaxed">
                Être une communauté où chaque personne découvre sa valeur en Christ,
                grandit dans sa foi et impacte positivement son entourage.
              </p>
            )}
            {activeTab === 'mission' && (
              <p className="text-gray-700 leading-relaxed">
                Annoncer l'Évangile, former des disciples, servir notre prochain et
                rassembler les familles autour de valeurs d'amour et de partage.
              </p>
            )}
            {activeTab === 'valeurs' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-[#0a2540] mb-1">Amour</h3>
                  <p className="text-gray-600 text-sm">Accueillir chacun sans jugement</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#0a2540] mb-1">Foi</h3>
                  <p className="text-gray-600 text-sm">Croire en Dieu et en sa puissance</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#0a2540] mb-1">Service</h3>
                  <p className="text-gray-600 text-sm">Mettre nos talents au service des autres</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pasteur */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-[#0a2540]">Notre pasteur</h2>
          <div className="bg-gray-50 rounded-lg p-8 flex flex-col md:flex-row gap-6">
            <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto md:mx-0 flex items-center justify-center flex-shrink-0">
              <span className="text-gray-400 text-sm">Photo</span>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Pasteur Boniface Laen</h3>
              <p className="text-gray-600 mb-3">Fondateur et pasteur principal</p>
              <p className="text-gray-700">
                Avec une passion pour l'enseignement biblique et l'accompagnement spirituel,
                le Pasteur Boniface Laen guide l'Église Essentiel depuis sa création.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}