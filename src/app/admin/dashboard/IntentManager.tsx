'use client';

import { useState, useEffect, FormEvent } from 'react';

interface Intent {
  id: string;
  name: string;
  response: string;
}

export function IntentManager() {
  const [intents, setIntents] = useState<Intent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIntent, setEditingIntent] = useState<Intent | null>(null);
  const [formState, setFormState] = useState({ name: '', response: '' });

  useEffect(() => {
    fetchIntents();
  }, []);

  const fetchIntents = async () => {
    try {
      const res = await fetch('/api/admin/intents');
      const data = await res.json();
      setIntents(data);
    } catch (error) {
      console.error('Failed to fetch intents', error);
    } finally {
      setIsLoading(false);
    }
  };

  const openModal = (intent: Intent | null = null) => {
    setEditingIntent(intent);
    setFormState(intent ? { name: intent.name, response: intent.response } : { name: '', response: '' });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingIntent(null);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const url = editingIntent ? `/api/admin/intents/${editingIntent.id}` : '/api/admin/intents';
    const method = editingIntent ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      if (res.ok) {
        fetchIntents();
        closeModal();
      } else {
        console.error('Failed to save intent');
      }
    } catch (error) {
      console.error('Failed to save intent', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette réclamation ?')) {
      try {
        const res = await fetch(`/api/admin/intents/${id}`, { method: 'DELETE' });
        if (res.ok) {
          fetchIntents();
        } else {
          console.error('Failed to delete intent');
        }
      } catch (error) {
        console.error('Failed to delete intent', error);
      }
    }
  };

  if (isLoading) {
    return <div className="text-center py-10">Chargement...</div>;
  }

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <button onClick={() => openModal()} className="px-4 py-2 font-medium text-white bg-green-600 rounded-md hover:bg-green-700">
          Ajouter une réclamation
        </button>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <ul className="divide-y divide-gray-200">
          {intents.map((intent) => (
            <li key={intent.id} className="px-6 py-4">
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-600 max-w-[500px] truncate">{intent.name}</p>
                  <p className="mt-1 text-sm text-gray-600">{intent.response}</p>
                </div>
                <div className="ml-4 flex-shrink-0 space-x-2">
                  <button onClick={() => openModal(intent)} className="px-3 py-1 text-sm font-medium text-white bg-yellow-500 rounded-md hover:bg-yellow-600">Modifier</button>
                  <button onClick={() => handleDelete(intent.id)} className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700">Supprimer</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">{editingIntent ? 'Modifier' : 'Ajouter'} une réclamation</h2>
            <form onSubmit={handleFormSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom de la réclamation</label>
                <input type="text" name="name" id="name" value={formState.name} onChange={handleFormChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="response" className="block text-sm font-medium text-gray-700">Réponse automatique</label>
                <textarea name="response" id="response" value={formState.response} onChange={handleFormChange} required rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div className="flex justify-end space-x-4">
                <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Annuler</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Sauvegarder</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
