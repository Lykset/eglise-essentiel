'use client';
import { useState } from 'react';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'Église Essentiel',
    siteDescription: 'Une communauté chrétienne en Nouvelle-Calédonie',
    contactEmail: 'contact@eglise-essentiel.nc',
    contactPhone: '123456',
    address: '123 Rue de l\'Église, Nouméa',
    liveStreamUrl: '',
    maintenanceMode: false
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Paramètres du site</h1>

      {saved && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">✅ Paramètres enregistrés</div>}

      <div className="bg-white border rounded-lg p-6 space-y-4">
        <div><label className="block text-sm font-medium mb-1">Nom du site</label><input type="text" name="siteName" value={settings.siteName} onChange={handleChange} className="w-full border p-2 rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">Description</label><textarea name="siteDescription" rows={2} value={settings.siteDescription} onChange={handleChange} className="w-full border p-2 rounded" /></div>
        <div className="grid md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Email de contact</label><input type="email" name="contactEmail" value={settings.contactEmail} onChange={handleChange} className="w-full border p-2 rounded" /></div>
          <div><label className="block text-sm font-medium mb-1">Téléphone</label><input type="text" name="contactPhone" value={settings.contactPhone} onChange={handleChange} className="w-full border p-2 rounded" /></div>
        </div>
        <div><label className="block text-sm font-medium mb-1">Adresse</label><input type="text" name="address" value={settings.address} onChange={handleChange} className="w-full border p-2 rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">URL du live stream</label><input type="text" name="liveStreamUrl" placeholder="https://youtube.com/live/..." value={settings.liveStreamUrl} onChange={handleChange} className="w-full border p-2 rounded" /></div>
        <div className="flex items-center gap-3">
          <input type="checkbox" name="maintenanceMode" checked={settings.maintenanceMode} onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })} className="w-4 h-4" />
          <label className="text-sm">Mode maintenance</label>
        </div>
        <div className="pt-4"><button onClick={handleSave} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Enregistrer</button></div>
      </div>
    </div>
  );
}