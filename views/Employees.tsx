
import React, { useState } from 'react';
import { Employee } from '../types';
import { ICONS } from '../constants';

interface EmployeesViewProps {
  employees: Employee[];
  setEmployees: (employees: Employee[]) => void;
}

const EmployeesView: React.FC<EmployeesViewProps> = ({ employees, setEmployees }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const [formData, setFormData] = useState<Partial<Employee>>({
    nom: '', prenom: '', poste: '', salaire: 0, dateEmbauche: new Date().toISOString().split('T')[0], statut: 'Actif'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEmployee) {
      setEmployees(employees.map(emp => emp.id === editingEmployee.id ? { ...emp, ...formData } as Employee : emp));
    } else {
      const newEmp: Employee = {
        ...formData as any,
        id: Date.now().toString(),
      };
      setEmployees([...employees, newEmp]);
    }
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingEmployee(null);
    setFormData({ nom: '', prenom: '', poste: '', salaire: 0, dateEmbauche: new Date().toISOString().split('T')[0], statut: 'Actif' });
  };

  const deleteEmployee = (id: string) => {
    if (window.confirm('Supprimer cet employé ?')) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Gestion du Personnel</h2>
          <p className="text-slate-500 mt-1">Gérez vos collaborateurs et leurs salaires</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl hover:bg-black transition-all shadow-xl shadow-slate-200 font-bold"
        >
          {ICONS.Plus} Nouvel Employé
        </button>
      </header>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-8 py-6">Employé</th>
                <th className="px-8 py-6">Poste</th>
                <th className="px-8 py-6 text-right">Salaire (FCFA)</th>
                <th className="px-8 py-6">Embauche</th>
                <th className="px-8 py-6">Statut</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center font-black uppercase">
                        {emp.prenom[0]}{emp.nom[0]}
                      </div>
                      <span className="font-bold text-slate-800">{emp.prenom} {emp.nom}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-slate-600 font-medium">{emp.poste}</td>
                  <td className="px-8 py-6 text-right font-black text-slate-900">{emp.salaire.toLocaleString()}</td>
                  <td className="px-8 py-6 text-slate-400 text-sm">{emp.dateEmbauche}</td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase ${
                      emp.statut === 'Actif' ? 'bg-emerald-50 text-emerald-600' : 
                      emp.statut === 'Congé' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {emp.statut}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => { setEditingEmployee(emp); setFormData(emp); setShowModal(true); }} className="p-3 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
                        {ICONS.Edit}
                      </button>
                      <button onClick={() => deleteEmployee(emp.id)} className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                        {ICONS.Trash}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-slate-400 italic">
                    Aucun employé enregistré.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">{editingEmployee ? 'Modifier Fiche' : 'Nouvel Employé'}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 font-bold">×</button>
            </div>
            <form onSubmit={handleSave} className="p-10 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Prénom</label>
                  <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" value={formData.prenom} onChange={e => setFormData({...formData, prenom: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nom</label>
                  <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Poste / Fonction</label>
                <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" value={formData.poste} onChange={e => setFormData({...formData, poste: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-emerald-600">Salaire (Mensuel)</label>
                  <input type="number" required className="w-full px-5 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl font-black text-emerald-700" value={formData.salaire} onChange={e => setFormData({...formData, salaire: parseInt(e.target.value) || 0})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Statut</label>
                  <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" value={formData.statut} onChange={e => setFormData({...formData, statut: e.target.value as any})}>
                    <option value="Actif">Actif</option>
                    <option value="Congé">En Congé</option>
                    <option value="Parti">Ancien Employé</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-4 pt-6">
                <button type="button" onClick={closeModal} className="px-8 py-4 font-bold text-slate-400 hover:bg-slate-50 rounded-2xl transition-all">ANNULER</button>
                <button type="submit" className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-slate-200 hover:scale-[1.02] active:scale-95 transition-all">
                  VALIDER LA FICHE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeesView;
