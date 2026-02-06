
import React from 'react';
import { AppState } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface StatsViewProps {
  state: AppState;
}

const StatsView: React.FC<StatsViewProps> = ({ state }) => {
  const calculateTotal = (obj: any, keys: string[]) => {
    if (!obj) return 0;
    return keys.reduce((acc, key) => acc + (obj[key] || 0), 0);
  };

  const revenueKeys = [
    'consultations', 'vaccinations', 'chirurgies', 'sterilisations', 'imagerie', 
    'laboratoire', 'ventesMedicaments', 'ventesAliments', 'honorairesDivers', 'assurances'
  ];

  const expenseKeys = [
    'achatMedicaments', 'fournituresMedicales', 'achatNourriture', 'achatRevente', 'fraisLabo', 'entretienMateriel',
    'loyer', 'fluides', 'assurancePro', 'honoraires', 'tel', 'carburant', 'fraisBancaires', 'autresFrais', 'totalSalaires'
  ];

  const allMonths = Array.from(new Set([
    ...state.revenues.map(r => r.date),
    ...state.expenses.map(e => e.date)
  ])).sort();

  const chartData = allMonths.map(month => {
    const rev = state.revenues.find(r => r.date === month);
    const exp = state.expenses.find(e => e.date === month);
    const totalRev = calculateTotal(rev, revenueKeys);
    const totalExp = calculateTotal(exp, expenseKeys);
    
    return {
      month: new Intl.DateTimeFormat('fr-FR', { month: 'short' }).format(new Date(month)),
      Revenus: totalRev,
      Dépenses: totalExp,
      Bénéfice: totalRev - totalExp
    };
  });

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Analyses & Statistiques</h2>
        <p className="text-slate-500 mt-1">Évolution des performances du cabinet</p>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {/* Main Trends Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-8">Flux de trésorerie mensuels</h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Legend iconType="circle" />
                <Area type="monotone" dataKey="Revenus" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                <Area type="monotone" dataKey="Dépenses" stroke="#f43f5e" fillOpacity={1} fill="url(#colorExp)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Benefit Curve */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Évolution du Bénéfice Net</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="stepAfter" dataKey="Bénéfice" stroke="#0ea5e9" fill="#e0f2fe" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Stock Profitability */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Répartition Stock (Valeur)</h3>
            <div className="space-y-4">
              {state.stock.slice(0, 6).map((item, idx) => {
                const totalValue = item.quantite * item.prixVente;
                const totalStockValue = state.stock.reduce((acc, s) => acc + (s.quantite * s.prixVente), 0);
                const percent = totalStockValue > 0 ? (totalValue / totalStockValue) * 100 : 0;
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-slate-700">{item.nom}</span>
                      <span className="text-slate-500">{totalValue.toLocaleString()} FCFA</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full rounded-full" 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
              {state.stock.length === 0 && (
                <p className="text-center text-slate-400 text-sm py-12 italic">Pas de données de stock</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsView;
