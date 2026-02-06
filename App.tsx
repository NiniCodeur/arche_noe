
import React, { useState, useEffect } from 'react';
import { AppState, Client, Employee, Revenue, Expense, StockItem, DailyTransaction } from './types';
import { NAVIGATION, ICONS } from './constants';
import { exportToExcel } from './utils/excelHelper';

// Views
import Dashboard from './views/Dashboard';
import DailyEntry from './views/DailyEntry';
import ClientsView from './views/Clients';
import EmployeesView from './views/Employees';
import FinancesView from './views/Finances';
import StockView from './views/Stock';
import StatsView from './views/Stats';
import Login from './views/Login';

const INITIAL_STATE: AppState = {
  isAuthenticated: false,
  clients: [],
  employees: [],
  dailyTransactions: [],
  revenues: [],
  expenses: [],
  stock: [],
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('arche_de_noe_data_final_v2');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem('arche_de_noe_data_final_v2', JSON.stringify(state));
  }, [state]);

  if (!state.isAuthenticated) {
    return <Login onLogin={() => setState(prev => ({ ...prev, isAuthenticated: true }))} />;
  }

  const updateClients = (clients: Client[]) => setState(prev => ({ ...prev, clients }));
  const updateEmployees = (employees: Employee[]) => setState(prev => ({ ...prev, employees }));
  const updateDaily = (dailyTransactions: DailyTransaction[]) => setState(prev => ({ ...prev, dailyTransactions }));
  const updateRevenues = (revenues: Revenue[]) => setState(prev => ({ ...prev, revenues }));
  const updateExpenses = (expenses: Expense[]) => setState(prev => ({ ...prev, expenses }));
  const updateStock = (stock: StockItem[]) => setState(prev => ({ ...prev, stock }));

  const addDailyTransaction = (t: DailyTransaction) => {
    setState(prev => ({ ...prev, dailyTransactions: [...prev.dailyTransactions, t] }));
  };

  const logout = () => {
    if (window.confirm('Voulez-vous vous déconnecter ?')) {
      setState(prev => ({ ...prev, isAuthenticated: false }));
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard state={state} />;
      case 'daily': return <DailyEntry dailyTransactions={state.dailyTransactions} setDaily={updateDaily} clients={state.clients} />;
      case 'clients': return <ClientsView clients={state.clients} setClients={updateClients} />;
      case 'employees': return <EmployeesView employees={state.employees} setEmployees={updateEmployees} />;
      case 'finances': return <FinancesView state={state} setRevenues={updateRevenues} setExpenses={updateExpenses} />;
      case 'stock': return <StockView stock={state.stock} setStock={updateStock} addDailyTransaction={addDailyTransaction} />;
      case 'stats': return <StatsView state={state} />;
      default: return <Dashboard state={state} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10">
        <div className="p-8 border-b border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-tr from-emerald-600 to-sky-600 rounded-[1.2rem] flex flex-col items-center justify-center text-white shadow-xl shadow-emerald-100">
            {ICONS.Ship}
            <div className="flex gap-0.5 mt-0.5">
              {ICONS.Dog}
              {ICONS.Cat}
            </div>
          </div>
          <div className="min-w-0">
            <h1 className="font-black text-slate-900 text-lg leading-tight uppercase tracking-tighter truncate">L'Arche de Noé</h1>
            <p className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest mt-0.5 italic truncate">Santé Animale</p>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
          {NAVIGATION.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id
                  ? 'bg-slate-900 text-white font-bold shadow-2xl shadow-slate-200 translate-x-2'
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <span className={activeTab === item.id ? 'text-white' : 'text-slate-300 group-hover:text-emerald-500'}>
                {item.icon}
              </span>
              <span className="text-sm tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100 space-y-3 bg-slate-50/50">
          <button
            onClick={() => exportToExcel(state)}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl hover:border-emerald-500 hover:text-emerald-600 transition-all font-bold text-sm shadow-sm"
          >
            {ICONS.Download}
            <span>Base Excel</span>
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all font-bold text-sm uppercase tracking-widest"
          >
            {ICONS.Logout}
            <span>Quitter</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-72 p-12">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
