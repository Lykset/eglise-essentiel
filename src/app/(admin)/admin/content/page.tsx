'use client';
import { useState } from 'react';

export default function AdminContent() {
  const [activeTab, setActiveTab] = useState<'news' | 'pages' | 'media'>('news');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Données temporaires
  const articles = [
    { id: '1', title: 'Grand rassemblement jeunesse', category: 'Événement', status: 'published', date: '2026-03-25' },
    { id: '2', title: 'Nouveau cycle de formation', category: 'Formation', status: 'published', date: '2026-03-20' },
    { id: '3', title: 'Message du pasteur', category: 'Spirituel', status: 'draft', date: '2026-03-18' },
  ];

  const pages = [
    { id: 'home', title: 'Accueil', lastModified: '2026-03-26', status: 'publiée' },
    { id: 'about', title: 'Qui sommes-nous', lastModified: '2026-03-25', status: 'publiée' },
    { id: 'departments', title: 'Départements', lastModified: '2026-03-24', status: 'publiée' },
  ];

  const media = [
    { id: '1', title: 'Culte du 22 mars', type: 'Vidéo', duration: '1h23' },
    { id: '2', title: 'Prédication - La foi', type: 'Audio', duration: '32 min' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestion des contenus</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Nouveau contenu
        </button>
      </div>

      {/* Onglets */}
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab('news')}
          className={`px-4 py-2 font-medium ${activeTab === 'news' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
        >
          Actualités
        </button>
        <button
          onClick={() => setActiveTab('pages')}
          className={`px-4 py-2 font-medium ${activeTab === 'pages' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
        >
          Pages
        </button>
        <button
          onClick={() => setActiveTab('media')}
          className={`px-4 py-2 font-medium ${activeTab === 'media' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
        >
          Médias
        </button>
      </div>

      {/* Actualités */}
      {activeTab === 'news' && (
        <div className="space-y-3">
          {articles.map(article => (
            <div key={article.id} className="border rounded-lg p-4 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold">{article.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${article.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {article.status === 'published' ? 'Publié' : 'Brouillon'}
                  </span>
                </div>
                <div className="text-sm text-gray-500 mt-1">{article.category} • {article.date}</div>
              </div>
              <div className="flex gap-2">
                <button className="text-blue-600">✏️</button>
                <button className="text-red-600">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pages */}
      {activeTab === 'pages' && (
        <div className="space-y-2">
          {pages.map(page => (
            <div key={page.id} className="border rounded-lg p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">{page.title}</div>
                <div className="text-sm text-gray-500">Dernière modification : {page.lastModified}</div>
              </div>
              <div className="flex gap-2">
                <button className="text-blue-600">✏️ Modifier</button>
                <button className="text-gray-600">👁️ Voir</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Médias */}
      {activeTab === 'media' && (
        <div className="grid md:grid-cols-2 gap-4">
          {media.map(item => (
            <div key={item.id} className="border rounded-lg p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">{item.title}</div>
                <div className="text-sm text-gray-500">{item.type} • {item.duration}</div>
              </div>
              <div className="flex gap-2">
                <button className="text-blue-600">✏️</button>
                <button className="text-red-600">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Popup création */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Créer un contenu</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select className="w-full border p-2 rounded">
                  <option>Actualité</option>
                  <option>Événement</option>
                  <option>Ressource</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Titre</label>
                <input type="text" className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Contenu</label>
                <textarea rows={5} className="w-full border p-2 rounded"></textarea>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 border rounded">Annuler</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" onClick={(e) => { e.preventDefault(); alert('Créé !'); setShowCreateModal(false); }}>Publier</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}