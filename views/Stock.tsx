
import React, { useState } from 'react';
import { StockItem, DailyTransaction } from '../types';
import { ICONS } from '../constants';

interface StockViewProps {
  stock: StockItem[];
  setStock: (stock: StockItem[]) => void;
  addDailyTransaction: (t: DailyTransaction) => void;
}

const StockView: React.FC<StockViewProps> = ({ stock, setStock, addDailyTransaction }) => {
  const [showModal, setShowModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState<{item: StockItem, action: 'sell' | 'buy'} | null>(null);
  const [editingItem, setEditingItem] = useState<StockItem | null>(null);
  const [actionQty, setActionQty] = useState(1);
  
  const [formData, setFormData] = useState<Partial<StockItem>>({
    nom: '', 
    categorie: 'Médicament', 
    quantite: 0, 
    seuilAlerte: 5, 
    prixAchat: 0, 
    prixVente: 0, 
    remarques: ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toLocaleDateString('fr-FR');
    if (editingItem) {
      setStock(stock.map(s => s.id === editingItem.id ? { ...s, ...formData, dateUpdate: now } as StockItem : s));
    } else {
      const newItem: StockItem = {
        ...formData as any,
        id: Date.now().toString(),
        dateEntree: now,
        dateUpdate: now
      };
      setStock([...stock, newItem]);
    }
    closeModal();
  };

  const handleQuickAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showActionModal) return;

    const { item, action } = showActionModal;
    const qty = actionQty;

    if (action === 'sell' && item.quantite < qty) {
      alert("⚠️ Stock insuffisant pour réaliser cette vente !");
      return;
    }

    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10);
    
    // Update stock automatically
    const newQty = action === 'sell' ? item.quantite - qty : item.quantite + qty;
    setStock(stock.map(s => s.id === item.id ? { ...s, quantite: newQty, dateUpdate: now.toLocaleDateString('fr-FR') } : s));

    // Register transaction automatically
    const transaction: DailyTransaction = {
      id: Date.now().toString(),
      date: dateStr,
      type: action === 'sell' ? 'revenue' : 'expense',
      categorie: action === 'sell' 
        ? (item.categorie === 'Médicament' ? 'ventesMedicaments' : 'ventesAliments')
        : (item.categorie === 'Médicament' ? 'achatMedicaments' : 'achatNourriture'),
      montant: action === 'sell' ? item.prixVente * qty : item.prixAchat * qty,
      description: `${action === 'sell' ? 'Vente' : 'Achat'} stock: ${qty} x ${item.nom}`,
      clientNom: action === 'sell' ? 'Vente Comptoir' : 'Fournisseur'
    };
    addDailyTransaction(transaction);
    
    setShowActionModal(null);
    setActionQty(1);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({ nom: '', categorie: 'Médicament', quantite: 0, seuilAlerte: 5, prixAchat: 0, prixVente: 0, remarques: '' });
  };

  const lowStockItems = stock.filter(item => item.quantite <= item.seuilAlerte);

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Gestion du Stock</h2>
          <p className="text-slate-500 mt-1">Inventaire et réapprovisionnement automatique</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 font-bold"
          >
            {ICONS.Plus} Nouveau Produit
          </button>
        </div>
      </header>

      {/* Alert Banner */}
      {lowStockItems.length > 0 && (
        <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-center justify-between animate-in fade-in slide-in-from-top duration-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center animate-pulse">
              {ICONS.Alert}
            </div>
            <div>
              <p className="font-bold text-rose-800">Alertes Stock Bas !</p>
              <p className="text-rose-600 text-sm">{lowStockItems.length} article(s) nécessitent votre attention.</p>
            </div>
          </div>
          <div className="flex -space-x-2">
            {lowStockItems.slice(0, 3).map((item, i) => (
              <div key={i} title={item.nom} className="w-8 h-8 rounded-full bg-rose-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-rose-700 uppercase">
                {item.nom[0]}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Article</th>
                <th className="px-6 py-4">Catégorie</th>
                <th className="px-6 py-4 text-center">En Stock</th>
                <th className="px-6 py-4">Seuil Alerte</th>
                <th className="px-6 py-4">P.A / P.V</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stock.map((item) => {
                const isLow = item.quantite <= item.seuilAlerte;
                return (
                  <tr key={item.id} className={`hover:bg-slate-50/50 transition-colors group ${isLow ? 'bg-rose-50/20' : ''}`}>
                    <td className="px-6 py-4">
                      <p className={`font-bold ${isLow ? 'text-rose-700' : 'text-slate-800'}`}>{item.nom}</p>
                      <p className="text-[10px] text-slate-400">Màj: {item.dateUpdate}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.categorie === 'Médicament' ? 'bg-purple-50 text-purple-600' : 'bg-amber-50 text-amber-600'}`}>
                        {item.categorie}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className={`inline-block px-4 py-1.5 rounded-xl font-black text-sm transition-all ${isLow ? 'bg-rose-100 text-rose-700 ring-2 ring-rose-300 animate-pulse' : 'bg-emerald-50 text-emerald-600'}`}>
                          {item.quantite}
                        </span>
                        {isLow && <span className="text-[9px] font-bold text-rose-500 uppercase mt-1">Réappro !</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-slate-400 font-bold text-xs">≤ {item.seuilAlerte}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs">
                        <p className="text-slate-400">Achat: <span className="text-slate-700 font-semibold">{item.prixAchat.toLocaleString()}</span></p>
                        <p className="text-emerald-500">Vente: <span className="font-bold">{item.prixVente.toLocaleString()}</span></p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => { setShowActionModal({item, action: 'sell'}); setActionQty(1); }} 
                          className="p-2.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-all flex items-center gap-1.5 text-xs font-bold"
                          title="Vendre (déduit le stock)"
                        >
                          {ICONS.Sell} VENDRE
                        </button>
                        <button 
                          onClick={() => { setShowActionModal({item, action: 'buy'}); setActionQty(1); }} 
                          className="p-2.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition-all flex items-center gap-1.5 text-xs font-bold"
                          title="Acheter (augmente le stock)"
                        >
                          {ICONS.Buy} ACHETER
                        </button>
                        <button onClick={() => { setEditingItem(item); setFormData(item); setShowModal(true); }} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl">
                          {ICONS.Edit}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sale/Buy Modal */}
      {showActionModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-[2rem] w-full max-w-sm shadow-2xl overflow-hidden animate-in zoom-in duration-200">
             <div className={`p-6 flex items-center gap-3 ${showActionModal.action === 'sell' ? 'bg-emerald-600' : 'bg-rose-600'} text-white`}>
                <div className="p-2 bg-white/20 rounded-lg">
                  {showActionModal.action === 'sell' ? ICONS.Sell : ICONS.Buy}
                </div>
                <h3 className="font-bold text-lg">
                  {showActionModal.action === 'sell' ? 'Vente de produit' : 'Achat de produit'}
                </h3>
             </div>
             <form onSubmit={handleQuickAction} className="p-8 space-y-6">
                <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Article sélectionné</p>
                   <p className="text-xl font-black text-slate-800">{showActionModal.item.nom}</p>
                   <p className="text-sm text-slate-500 mt-1">En stock : <span className="font-bold">{showActionModal.item.quantite}</span></p>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quantité à {showActionModal.action === 'sell' ? 'vendre' : 'ajouter'}</label>
                   <input 
                    type="number" 
                    min="1" 
                    max={showActionModal.action === 'sell' ? showActionModal.item.quantite : 9999}
                    required 
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-black text-2xl text-center focus:border-emerald-500 transition-all outline-none"
                    value={actionQty}
                    onChange={e => setActionQty(parseInt(e.target.value) || 0)}
                   />
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase">Total {showActionModal.action === 'sell' ? 'Recette' : 'Dépense'}</span>
                  <span className={`text-lg font-black ${showActionModal.action === 'sell' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {(actionQty * (showActionModal.action === 'sell' ? showActionModal.item.prixVente : showActionModal.item.prixAchat)).toLocaleString()} FCFA
                  </span>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowActionModal(null)} className="flex-1 py-4 font-bold text-slate-400 hover:bg-slate-50 rounded-2xl transition-all">ANNULER</button>
                  <button type="submit" className={`flex-1 py-4 font-bold text-white rounded-2xl shadow-lg transition-all active:scale-95 ${showActionModal.action === 'sell' ? 'bg-emerald-600 shadow-emerald-100' : 'bg-rose-600 shadow-rose-100'}`}>
                    CONFIRMER
                  </button>
                </div>
             </form>
          </div>
        </div>
      )}

      {/* Main Stock Form Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-800">
                {editingItem ? 'Modifier le produit' : 'Nouveau produit'}
              </h3>
              <button onClick={closeModal} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200 text-slate-400 transition-colors">×</button>
            </div>
            
            <form onSubmit={handleSave} className="p-10 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Désignation</label>
                <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/5 font-bold" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Catégorie</label>
                  <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-semibold" value={formData.categorie} onChange={e => setFormData({...formData, categorie: e.target.value as any})}>
                    <option value="Médicament">Médicament</option>
                    <option value="Aliment">Aliment</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Seuil d'Alerte</label>
                  <input type="number" required className="w-full px-5 py-4 bg-rose-50 border-2 border-rose-100 rounded-2xl font-bold text-rose-600" value={formData.seuilAlerte} onChange={e => setFormData({...formData, seuilAlerte: parseInt(e.target.value) || 0})} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Prix d'Achat</label>
                  <input type="number" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-rose-600" value={formData.prixAchat} onChange={e => setFormData({...formData, prixAchat: parseInt(e.target.value) || 0})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Prix de Vente</label>
                  <input type="number" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-emerald-600" value={formData.prixVente} onChange={e => setFormData({...formData, prixVente: parseInt(e.target.value) || 0})} />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-8">
                <button type="button" onClick={closeModal} className="px-8 py-4 text-slate-400 font-bold rounded-2xl hover:bg-slate-50">ANNULER</button>
                <button type="submit" className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-100 hover:scale-[1.02] active:scale-95 transition-all">
                  VALIDER LE PRODUIT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockView;
