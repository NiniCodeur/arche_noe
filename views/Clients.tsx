
import React, { useState } from 'react';
import { Client } from '../types';
import { ICONS } from '../constants';

interface ClientsViewProps {
  clients: Client[];
  setClients: (clients: Client[]) => void;
}

const ClientsView: React.FC<ClientsViewProps> = ({ clients, setClients }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [search, setSearch] = useState('');

  const [formData, setFormData] = useState<Partial<Client>>({
    nom: '', prenom: '', adresse: '', codePostal: '', ville: '',
    portable: '', typeAnimal: '', ageAnimal: '',
    diagnostic: '', prestations: '', actions: '', remarques: ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingClient) {
      setClients(clients.map(c => c.id === editingClient.id ? { ...c, ...formData } as Client : c));
    } else {
      const newClient: Client = {
        ...formData as any,
        id: Date.now().toString(),
      };
      setClients([...clients, newClient]);
    }
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingClient(null);
    setFormData({
      nom: '', prenom: '', adresse: '', codePostal: '', ville: '',
      portable: '', typeAnimal: '', ageAnimal: '',
      diagnostic: '', prestations: '', actions: '', remarques: ''
    });
  };

  const startEdit = (client: Client) => {
    setEditingClient(client);
    setFormData(client);
    setShowModal(true);
  };

  const deleteClient = (id: string) => {
    if (window.confirm('Supprimer ce client ?')) {
      setClients(clients.filter(c => c.id !== id));
    }
  };

  const filteredClients = clients.filter(c => 
    `${c.nom} ${c.prenom}`.toLowerCase().includes(search.toLowerCase()) ||
    c.typeAnimal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Clients & Animaux</h2>
          <p className="text-slate-500 mt-1">Gérez votre base de données patients</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
        >
          {ICONS.Plus}
          <span className="font-semibold">Nouveau Client</span>
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="relative max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              {ICONS.Search}
            </span>
            <input
              type="text"
              placeholder="Rechercher par nom ou animal..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Animal</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Ville</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                        {client.nom[0]}
                      </div>
                      <span className="font-semibold text-slate-800">{client.nom} {client.prenom}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-600 font-medium">{client.typeAnimal}</span>
                    <span className="text-xs text-slate-400 ml-2">({client.ageAnimal} ans)</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm">
                    {client.portable}
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {client.ville}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(client)} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                        {ICONS.Edit}
                      </button>
                      <button onClick={() => deleteClient(client.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                        {ICONS.Trash}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredClients.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                    Aucun client trouvé
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
              <h3 className="text-xl font-bold text-slate-800">
                {editingClient ? 'Modifier Client' : 'Nouveau Client'}
              </h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-8 space-y-8">
              <section>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Propriétaire</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required placeholder="Nom" className="form-input rounded-xl border-slate-200 p-3 w-full border" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} />
                  <input required placeholder="Prénom" className="form-input rounded-xl border-slate-200 p-3 w-full border" value={formData.prenom} onChange={e => setFormData({...formData, prenom: e.target.value})} />
                  <input placeholder="Adresse" className="form-input rounded-xl border-slate-200 p-3 w-full border md:col-span-2" value={formData.adresse} onChange={e => setFormData({...formData, adresse: e.target.value})} />
                  <input placeholder="Code Postal" className="form-input rounded-xl border-slate-200 p-3 w-full border" value={formData.codePostal} onChange={e => setFormData({...formData, codePostal: e.target.value})} />
                  <input placeholder="Ville" className="form-input rounded-xl border-slate-200 p-3 w-full border" value={formData.ville} onChange={e => setFormData({...formData, ville: e.target.value})} />
                  <input placeholder="Portable" className="form-input rounded-xl border-slate-200 p-3 w-full border" value={formData.portable} onChange={e => setFormData({...formData, portable: e.target.value})} />
                </div>
              </section>

              <section>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Patient (Animal)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input placeholder="Type d'animal (Chien, Chat...)" className="form-input rounded-xl border-slate-200 p-3 w-full border" value={formData.typeAnimal} onChange={e => setFormData({...formData, typeAnimal: e.target.value})} />
                  <input placeholder="Âge" className="form-input rounded-xl border-slate-200 p-3 w-full border" value={formData.ageAnimal} onChange={e => setFormData({...formData, ageAnimal: e.target.value})} />
                </div>
              </section>

              <section>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Suivi Médical</h4>
                <div className="space-y-4">
                  <textarea placeholder="Diagnostic" className="form-input rounded-xl border-slate-200 p-3 w-full border h-20" value={formData.diagnostic} onChange={e => setFormData({...formData, diagnostic: e.target.value})} />
                  <textarea placeholder="Prestations réalisées" className="form-input rounded-xl border-slate-200 p-3 w-full border h-20" value={formData.prestations} onChange={e => setFormData({...formData, prestations: e.target.value})} />
                  <textarea placeholder="Actions à mener" className="form-input rounded-xl border-slate-200 p-3 w-full border h-20" value={formData.actions} onChange={e => setFormData({...formData, actions: e.target.value})} />
                  <textarea placeholder="Remarques" className="form-input rounded-xl border-slate-200 p-3 w-full border h-20" value={formData.remarques} onChange={e => setFormData({...formData, remarques: e.target.value})} />
                </div>
              </section>

              <div className="flex justify-end gap-3 pt-4 sticky bottom-0 bg-white pb-4 border-t border-slate-100 pt-4">
                <button type="button" onClick={closeModal} className="px-6 py-3 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors">
                  Annuler
                </button>
                <button type="submit" className="px-8 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all font-bold shadow-lg shadow-emerald-100">
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientsView;
