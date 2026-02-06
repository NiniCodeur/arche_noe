
import React, { useState, useEffect } from 'react';
import { AppState, Revenue, Expense } from '../types';
import { REVENUE_CATEGORIES, MEDICAL_EXPENSES, GENERAL_EXPENSES, ICONS } from '../constants';
import { Users } from 'lucide-react';

interface FinancesViewProps {
  state: AppState;
  setRevenues: (rev: Revenue[]) => void;
  setExpenses: (exp: Expense[]) => void;
}

const FinancesView: React.FC<FinancesViewProps> = ({ state, setRevenues, setExpenses }) => {
  const [activeSubTab, setActiveSubTab] = useState<'revenues' | 'expenses'>('revenues');
  const [expenseSection, setExpenseSection] = useState<'medical' | 'general' | 'personnel'>('medical');
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  
  const [localRev, setLocalRev] = useState<Revenue | null>(null);
  const [localExp, setLocalExp] = useState<Expense | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  // Total salaires ACTUELS des employés actifs
  const currentTotalSalaries = state.employees
    .filter(e => e.statut === 'Actif')
    .reduce((sum, e) => sum + e.salaire, 0);

  useEffect(() => {
    const rev = state.revenues.find(r => r.date === selectedMonth) || {
      id: '', date: selectedMonth, 
      consultations: 0, vaccinations: 0, chirurgies: 0, sterilisations: 0, imagerie: 0, 
      laboratoire: 0, ventesMedicaments: 0, ventesAliments: 0, honorairesDivers: 0, assurances: 0
    } as Revenue;

    const exp = state.expenses.find(e => e.date === selectedMonth) || {
      id: '', date: selectedMonth,
      achatMedicaments: 0, fournituresMedicales: 0, achatNourriture: 0, achatRevente: 0, fraisLabo: 0, entretienMateriel: 0,
      totalSalaires: 0, // Initialisé à 0 si nouveau mois
      loyer: 0, fluides: 0, assurancePro: 0, honoraires: 0, tel: 0, carburant: 0, fraisBancaires: 0, autresFrais: 0
    } as Expense;

    setLocalRev(rev);
    setLocalExp(exp);
    setIsSaved(false);
  }, [selectedMonth, state.revenues, state.expenses]);

  const aggregateFromDaily = () => {
    if (!localRev || !localExp) return;
    const dailyInMonth = state.dailyTransactions.filter(t => t.date.startsWith(selectedMonth));
    
    if (activeSubTab === 'revenues') {
      const newRev: any = { ...localRev };
      REVENUE_CATEGORIES.forEach(cat => {
        newRev[cat.id] = dailyInMonth
          .filter(t => t.type === 'revenue' && t.categorie === cat.id)
          .reduce((sum, t) => sum + t.montant, 0);
      });
      setLocalRev(newRev);
    } else {
      const newExp: any = { ...localExp };
      [...MEDICAL_EXPENSES, ...GENERAL_EXPENSES].forEach(cat => {
        newExp[cat.id] = dailyInMonth
          .filter(t => t.type === 'expense' && t.categorie === cat.id)
          .reduce((sum, t) => sum + t.montant, 0);
      });
      setLocalExp(newExp);
    }
    alert(`Données journalières récupérées !`);
  };

  const validateRevenues = () => {
    if (!localRev) return;
    const exists = state.revenues.find(r => r.date === selectedMonth);
    const newRevenues = exists 
      ? state.revenues.map(r => r.date === selectedMonth ? localRev : r)
      : [...state.revenues, { ...localRev, id: Date.now().toString() }];
    setRevenues(newRevenues);
    setIsSaved(true);
  };

  const validateExpenses = () => {
    if (!localExp) return;
    
    // CRUCIAL : On injecte les salaires actuels dans l'objet expense final pour ce mois
    const expenseToSave = { 
      ...localExp, 
      totalSalaires: currentTotalSalaries 
    };

    const exists = state.expenses.find(e => e.date === selectedMonth);
    const newExpenses = exists 
      ? state.expenses.map(e => e.date === selectedMonth ? expenseToSave : e)
      : [...state.expenses, { ...expenseToSave, id: Date.now().toString() }];
    
    setExpenses(newExpenses);
    setLocalExp(expenseToSave); // On met à jour l'état local pour refléter le changement
    setIsSaved(true);
    alert(`Bilan Dépenses validé. ${currentTotalSalaries.toLocaleString()} FCFA de salaires ont été prélevés.`);
  };

  if (!localRev || !localExp) return null;

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Bilans Mensuels</h2>
          <p className="text-slate-500 mt-1">Validation des comptes pour {selectedMonth}</p>
        </div>
        <div className="flex gap-2 p-1 bg-slate-100 rounded-[1.5rem]">
          <button 
            onClick={() => setActiveSubTab('revenues')}
            className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all ${activeSubTab === 'revenues' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
          >
            RECETTES
          </button>
          <button 
            onClick={() => setActiveSubTab('expenses')}
            className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all ${activeSubTab === 'expenses' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500'}`}
          >
            DÉPENSES
          </button>
        </div>
      </header>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 min-h-[500px] flex flex-col">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <input 
            type="month" 
            className="bg-slate-50 px-6 py-3 rounded-2xl border-none text-slate-800 font-bold focus:ring-0 cursor-pointer"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
          <button 
            onClick={aggregateFromDaily}
            className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold hover:bg-black transition-all flex items-center gap-2"
          >
            {ICONS.Download} Importer le journal de caisse
          </button>
        </div>

        {activeSubTab === 'expenses' && (
          <div className="flex gap-4 mb-10 border-b border-slate-50 pb-4">
            <button 
              onClick={() => setExpenseSection('medical')}
              className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold transition-all ${expenseSection === 'medical' ? 'bg-rose-50 text-rose-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {ICONS.Medical} ACHATS MÉDICAUX
            </button>
            <button 
              onClick={() => setExpenseSection('general')}
              className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold transition-all ${expenseSection === 'general' ? 'bg-rose-50 text-rose-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {ICONS.Bill} FRAIS GÉNÉRAUX
            </button>
            <button 
              onClick={() => setExpenseSection('personnel')}
              className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold transition-all ${expenseSection === 'personnel' ? 'bg-rose-50 text-rose-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Users size={16} /> PERSONNEL (RH)
            </button>
          </div>
        )}

        <div className="flex-1">
          {activeSubTab === 'revenues' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {REVENUE_CATEGORIES.map(cat => (
                <div key={cat.id} className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block ml-2">{cat.label}</label>
                  <input
                    type="number"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-emerald-600 text-lg focus:bg-white focus:ring-4 focus:ring-emerald-500/5 transition-all"
                    value={(localRev as any)[cat.id]}
                    onChange={(e) => setLocalRev({ ...localRev, [cat.id]: parseInt(e.target.value) || 0 })}
                  />
                </div>
              ))}
            </div>
          ) : (
            <>
              {expenseSection === 'medical' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MEDICAL_EXPENSES.map(cat => (
                    <div key={cat.id} className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block ml-2">{cat.label}</label>
                      <input
                        type="number"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-rose-600 text-lg transition-all"
                        value={(localExp as any)[cat.id]}
                        onChange={(e) => setLocalExp({ ...localExp, [cat.id]: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  ))}
                </div>
              )}
              {expenseSection === 'general' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {GENERAL_EXPENSES.map(cat => (
                    <div key={cat.id} className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block ml-2">{cat.label}</label>
                      <input
                        type="number"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-rose-600 text-lg transition-all"
                        value={(localExp as any)[cat.id]}
                        onChange={(e) => setLocalExp({ ...localExp, [cat.id]: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  ))}
                </div>
              )}
              {expenseSection === 'personnel' && (
                <div className="bg-slate-50 p-10 rounded-[2rem] border border-slate-100 flex flex-col items-center justify-center text-center">
                   <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-rose-500 shadow-xl shadow-rose-100 mb-6">
                      <Users size={32} />
                   </div>
                   <h4 className="text-xl font-black text-slate-800 mb-2">Salaires Mensuels Automatisés</h4>
                   <p className="text-slate-500 text-sm max-w-sm mb-6">Le montant total est calculé à partir de vos fiches employés "Actifs".</p>
                   
                   <div className="flex flex-col md:flex-row gap-4">
                      <div className="bg-white px-8 py-6 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Masse Salariale Actuelle</p>
                        <p className="text-3xl font-black text-rose-600">{currentTotalSalaries.toLocaleString()} <span className="text-sm">FCFA</span></p>
                      </div>
                      
                      {localExp.totalSalaires > 0 && localExp.totalSalaires !== currentTotalSalaries && (
                        <div className="bg-amber-50 px-8 py-6 rounded-3xl border border-amber-100">
                          <p className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.2em] mb-1">Montant déjà enregistré</p>
                          <p className="text-3xl font-black text-amber-600">{localExp.totalSalaires.toLocaleString()} <span className="text-sm">FCFA</span></p>
                        </div>
                      )}
                   </div>
                   
                   <p className="mt-8 text-[11px] text-slate-400 max-w-md italic">
                     Remarque : Les salaires seront officiellement comptabilisés comme dépenses lorsque vous validerez le bilan en bas de page.
                   </p>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex justify-end pt-10 border-t border-slate-50 mt-10">
          <button 
            onClick={activeSubTab === 'revenues' ? validateRevenues : validateExpenses}
            className={`px-12 py-5 text-white rounded-[2rem] font-black uppercase tracking-widest shadow-2xl transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-3 ${activeSubTab === 'revenues' ? 'bg-emerald-600 shadow-emerald-100' : 'bg-rose-600 shadow-rose-100'}`}
          >
            {ICONS.Check} Valider le bilan {activeSubTab === 'revenues' ? 'Recettes' : 'Dépenses'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinancesView;
