
import * as XLSX from 'xlsx';
import { AppState } from '../types';

// Fix: Added employees to exportToExcel to ensure full state backup
export const exportToExcel = (state: AppState) => {
  const wb = XLSX.utils.book_new();

  // Leaf 1: Clients
  const wsClients = XLSX.utils.json_to_sheet(state.clients);
  XLSX.utils.book_append_sheet(wb, wsClients, "Clients-Animaux");

  // Leaf 2: Personnel
  const wsEmployees = XLSX.utils.json_to_sheet(state.employees);
  XLSX.utils.book_append_sheet(wb, wsEmployees, "Personnel");

  // Leaf 3: Daily Transactions
  const wsDaily = XLSX.utils.json_to_sheet(state.dailyTransactions);
  XLSX.utils.book_append_sheet(wb, wsDaily, "Saisie-Journaliere");

  // Leaf 4: Revenues
  const wsRevenues = XLSX.utils.json_to_sheet(state.revenues);
  XLSX.utils.book_append_sheet(wb, wsRevenues, "Revenus");

  // Leaf 5: Expenses
  const wsExpenses = XLSX.utils.json_to_sheet(state.expenses);
  XLSX.utils.book_append_sheet(wb, wsExpenses, "Dépenses");

  // Leaf 6: Stock
  const stockWithCalcs = state.stock.map(item => ({
    ...item,
    valeurAchat: item.quantite * item.prixAchat,
    valeurVente: item.quantite * item.prixVente,
    beneficeUnitaire: item.prixVente - item.prixAchat,
    beneficeTotal: item.quantite * (item.prixVente - item.prixAchat)
  }));
  const wsStock = XLSX.utils.json_to_sheet(stockWithCalcs);
  XLSX.utils.book_append_sheet(wb, wsStock, "Stock");

  XLSX.writeFile(wb, "ArcheDeNoe_BaseDonnees.xlsx");
};

export const importFromExcel = (file: File): Promise<AppState> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        
        // Added check for "Personnel" sheet and fixed missing dailyTransactions in resolve
        const clients = XLSX.utils.sheet_to_json(workbook.Sheets["Clients-Animaux"]) as any[] || [];
        const employees = XLSX.utils.sheet_to_json(workbook.Sheets["Personnel"]) as any[] || [];
        const dailyTransactions = XLSX.utils.sheet_to_json(workbook.Sheets["Saisie-Journaliere"]) as any[] || [];
        const revenues = XLSX.utils.sheet_to_json(workbook.Sheets["Revenus"]) as any[] || [];
        const expenses = XLSX.utils.sheet_to_json(workbook.Sheets["Dépenses"]) as any[] || [];
        const stock = XLSX.utils.sheet_to_json(workbook.Sheets["Stock"]) as any[] || [];

        // Fix: Added missing properties 'isAuthenticated' and 'employees' to satisfy AppState interface
        resolve({
          isAuthenticated: false,
          clients,
          employees,
          dailyTransactions,
          revenues,
          expenses,
          stock: stock.map(s => ({
            id: s.id,
            nom: s.nom,
            categorie: s.categorie,
            quantite: s.quantite,
            seuilAlerte: s.seuilAlerte || 5,
            prixAchat: s.prixAchat,
            prixVente: s.prixVente,
            dateEntree: s.dateEntree,
            dateUpdate: s.dateUpdate,
            remarques: s.remarques
          }))
        });
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsBinaryString(file);
  });
};
