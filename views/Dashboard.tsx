
import React from 'react';
import { AppState } from '../types';
import { ICONS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart3, Package, AlertCircle } from 'lucide-react';

interface DashboardProps {
  state: AppState;
}

const Dashboard: React.FC<DashboardProps> = ({ state }) => {
  const currentMonth = new Date().toISOString().slice(0, 7);
  
  const currentRevenue = state.revenues.find(r => r.date === currentMonth);
  const currentExpense = state.expenses.find(e => e.date === currentMonth);

  const calculateTotal = (obj: any, keys: string[]) => {
    if (!obj) return 0;
    return keys.reduce((acc, key) => acc + (obj[key] || 0), 0);
  };

  const totalRev = calculateTotal(currentRevenue, [
    'consultations', 'vaccinations', 'chirurgies', 'sterilisations', 'imagerie', 
    'laboratoire', 'ventesMedicaments', 'ventesAliments', 'honorairesDivers', 'assurances'
  ]);

  // On calcule le total des dépenses en incluant le champ totalSalaires
  const totalExp = calculateTotal(currentExpense, [
    'achatMedicaments', 'fournituresMedicales', 'achatNourriture', 'achatRevente', 'fraisLabo', 'entretienMateriel',
    'loyer', 'fluides', 'assurancePro', 'honoraires', 'tel', 'carburant', 'fraisBancaires', 'autresFrais', 'totalSalaires'
  ]);

  const profit = totalRev - totalExp;
  const stockValue = state.stock.reduce((acc, item) => acc + (item.quantite * item.prixVente), 0);
  const lowStockCount = state.stock.filter(item => item.quantite <= item.seuilAlerte).length;

  const chartData = [
    { name: 'Revenus', value: totalRev, color: '#10b981' },
    { name: 'Dépenses', value: totalExp, color: '#f43f5e' },
    { name: 'Bénéfice', value: profit, color: '#0ea5e9' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Bonjour !</h2>
          <p className="text-slate-500 mt-1">Résumé de l'activité pour {new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(new Date())}</p>
        </div>
        {lowStockCount > 0 && (
          <div className="flex items-center gap-3 px-6 py-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl animate-bounce">
            <AlertCircle size={20} />
            <span className="font-black text-sm">{lowStockCount} Articles en stock bas !</span>
          </div>
        )}
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              {ICONS.Revenue}
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">Ce mois</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Revenus Totaux</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalRev.toLocaleString()} FCFA</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
              {ICONS.Expense}
            </div>
            <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-1 rounded-lg">Ce mois</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Dépenses Totales</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalExp.toLocaleString()} FCFA</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-sky-50 text-sky-600 rounded-xl">
              <BarChart3 size={18} />
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${profit >= 0 ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
              {profit >= 0 ? 'Profit' : 'Perte'}
            </span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Bénéfice Net</p>
          <p className={`text-2xl font-bold mt-1 ${profit >= 0 ? 'text-slate-900' : 'text-rose-600'}`}>{profit.toLocaleString()} FCFA</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 ring-2 ring-emerald-50">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Package size={18} />
            </div>
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">Valeur</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Valeur du Stock</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stockValue.toLocaleString()} FCFA</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Aperçu financier</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Derniers Clients</h3>
          <div className="space-y-4">
            {state.clients.slice(-5).reverse().map((client, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold uppercase">
                  {client.nom[0]}{client.prenom[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{client.prenom} {client.nom}</p>
                  <p className="text-xs text-slate-400 truncate">{client.typeAnimal} • {client.ville}</p>
                </div>
              </div>
            ))}
            {state.clients.length === 0 && (
              <p className="text-center text-slate-400 text-sm py-8 italic">Aucun client enregistré</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
