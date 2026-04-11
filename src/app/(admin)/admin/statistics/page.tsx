'use client';
import { useState } from 'react';

export default function AdminStatistics() {
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('month');
  
  const weeklyData = [120, 145, 178, 210, 245, 289, 312];
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Statistiques</h1>

      {/* Période selector */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setPeriod('week')} className={`px-4 py-2 rounded ${period === 'week' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Semaine</button>
        <button onClick={() => setPeriod('month')} className={`px-4 py-2 rounded ${period === 'month' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Mois</button>
        <button onClick={() => setPeriod('year')} className={`px-4 py-2 rounded ${period === 'year' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Année</button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border rounded-lg p-4"><p className="text-sm text-gray-500">Visites</p><p className="text-2xl font-bold">1 247</p><p className="text-sm text-green-600">+27%</p></div>
        <div className="bg-white border rounded-lg p-4"><p className="text-sm text-gray-500">Membres actifs</p><p className="text-2xl font-bold">156</p><p className="text-sm text-green-600">+9.8%</p></div>
        <div className="bg-white border rounded-lg p-4"><p className="text-sm text-gray-500">Événements</p><p className="text-2xl font-bold">8</p><p className="text-sm text-green-600">+60%</p></div>
        <div className="bg-white border rounded-lg p-4"><p className="text-sm text-gray-500">Engagement</p><p className="text-2xl font-bold">68%</p><p className="text-sm text-green-600">+6%</p></div>
      </div>

      {/* Graphique */}
      <div className="bg-white border rounded-lg p-4 mb-6">
        <h2 className="font-bold mb-4">Fréquentation (dernière semaine)</h2>
        <div className="flex items-end h-48 gap-2">
          {weeklyData.map((value, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className="w-full bg-blue-500 rounded-t" style={{ height: `${(value / 400) * 100}%` }}></div>
              <span className="text-xs mt-2">{days[i]}</span>
              <span className="text-xs font-medium">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Répartition par département */}
      <div className="bg-white border rounded-lg p-4">
        <h2 className="font-bold mb-3">Répartition par département</h2>
        <div className="space-y-2">
          <div><span className="text-sm">Essentiel Youth</span><div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div></div></div>
          <div><span className="text-sm">École du samedi</span><div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-green-600 h-2 rounded-full" style={{ width: '25%' }}></div></div></div>
          <div><span className="text-sm">Mamans</span><div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-purple-600 h-2 rounded-full" style={{ width: '20%' }}></div></div></div>
          <div><span className="text-sm">Papas</span><div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-yellow-600 h-2 rounded-full" style={{ width: '15%' }}></div></div></div>
        </div>
      </div>
    </div>
  );
}