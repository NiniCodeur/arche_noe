
import React, { useState } from 'react';
import { DailyTransaction, Client } from '../types';
import { ICONS, REVENUE_CATEGORIES, EXPENSE_CATEGORIES } from '../constants';

interface DailyEntryProps {
  dailyTransactions: DailyTransaction[];
  setDaily: (transactions: DailyTransaction[]) => void;
  clients: Client[];
}

const DailyEntry: React.FC<DailyEntryProps> = ({ dailyTransactions, setDaily, clients }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [activeType, setActiveType] = useState<'revenue' | 'expense'>('revenue');
  
  const [formData, setFormData] = useState<Partial<DailyTransaction>>({
    type: 'revenue',
    categorie: 'consultations',
    montant: 0,
    description: '',
    clientNom: ''
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: DailyTransaction = {
      ...formData as any,
      type: activeType,
      id: Date.now().toString(),
      date: selectedDate
    };
    setDaily([...dailyTransactions, newEntry]);
    setFormData({ type: activeType, categorie: activeType === 'revenue' ? 'consultations' : 'achatMedicaments', montant: 0, description: '', clientNom: '' });
  };

  const deleteEntry = (id: string) => {
    if (window.confirm('Supprimer cette ligne ?')) {
      setDaily(dailyTransactions.filter(t => t.id !== id));
    }
  };

  const filteredTransactions = dailyTransactions.filter(t => t.date === selectedDate);
  const totalRev = filteredTransactions.filter(t => t.type === 'revenue').reduce((acc, t) => acc + t.montant, 0);
  const totalExp = filteredTransactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.montant, 0);

  const categories = activeType === 'revenue' ? REVENUE_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Journal de Caisse</h2>
          <p className="text-slate-500 mt-1">Saisie quotidienne des flux financiers</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
           <input 
            type="date" 
            className="px-4 py-2 bg-slate-50 border-none rounded-xl focus:ring-0 text-slate-700 font-semibold cursor-pointer"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                {ICONS.Check} Opérations du {new Date(selectedDate).toLocaleDateString('fr-FR')}
              </h3>
              <div className="flex gap-4">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold">
                  Recettes: +{totalRev.toLocaleString()}
                </span>
                <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold">
                  Dépenses: -{totalExp.toLocaleString()}
                </span>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                  <tr>
                    <th className="px-6 py-4">Type / Catégorie</th>
                    <th className="px-6 py-4">Détails</th>
                    <th className="px-6 py-4 text-right">Montant</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTransactions.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className={`text-[10px] font-bold uppercase ${t.type === 'revenue' ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {t.type === 'revenue' ? 'Recette' : 'Dépense'}
                          </span>
                          <span className="text-sm font-semibold text-slate-700">
                            {[...REVENUE_CATEGORIES, ...EXPENSE_CATEGORIES].find(c => c.id === t.categorie)?.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-slate-800">{t.clientNom || 'Sans client'}</p>
                        <p className="text-xs text-slate-400 italic">{t.description}</p>
                      </td>
                      <td className={`px-6 py-4 text-right font-bold ${t.type === 'revenue' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {t.type === 'revenue' ? '+' : '-'}{t.montant.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => deleteEntry(t.id)} className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all">
                          {ICONS.Trash}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredTransactions.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-20 text-center text-slate-400 italic text-sm">
                        Aucun mouvement enregistré pour cette journée.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 sticky top-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
              Ajouter une écriture
            </h3>
            
            <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-6">
              <button 
                onClick={() => { setActiveType('revenue'); setFormData({...formData, type: 'revenue', categorie: 'consultations'}) }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeType === 'revenue' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
              >
                RECETTE
              </button>
              <button 
                onClick={() => { setActiveType('expense'); setFormData({...formData, type: 'expense', categorie: 'achatMedicaments'}) }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeType === 'expense' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500'}`}
              >
                DÉPENSE
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Catégorie</label>
                <select 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 text-sm"
                  value={formData.categorie}
                  onChange={e => setFormData({...formData, categorie: e.target.value as any})}
                >
                  {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>

              {activeType === 'revenue' && (
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client</label>
                  <input 
                    type="text"
                    list="clients-list"
                    placeholder="Chercher un client..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                    value={formData.clientNom}
                    onChange={e => setFormData({...formData, clientNom: e.target.value})}
                  />
                  <datalist id="clients-list">
                    {clients.map(c => <option key={c.id} value={`${c.prenom} ${c.nom}`} />)}
                  </datalist>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Montant (FCFA)</label>
                <input 
                  type="number"
                  required
                  className={`w-full px-4 py-3 rounded-2xl font-bold text-lg border ${activeType === 'revenue' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-rose-50 border-rose-100 text-rose-700'}`}
                  value={formData.montant}
                  onChange={e => setFormData({...formData, montant: parseInt(e.target.value) || 0})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Notes complémentaires</label>
                <textarea 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl h-24 text-sm"
                  placeholder="Détails, n° ordonnance..."
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className={`w-full py-4 text-white rounded-2xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 ${activeType === 'revenue' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-100'}`}
              >
                {ICONS.Check} Valider l'opération
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyEntry;
