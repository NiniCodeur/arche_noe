
export interface Client {
  id: string;
  nom: string;
  prenom: string;
  adresse: string;
  codePostal: string;
  ville: string;
  portable: string;
  typeAnimal: string;
  ageAnimal: string;
  diagnostic: string;
  prestations: string;
  actions: string;
  remarques: string;
}

export interface Employee {
  id: string;
  nom: string;
  prenom: string;
  poste: string;
  salaire: number;
  dateEmbauche: string;
  statut: 'Actif' | 'Congé' | 'Parti';
}

export type TransactionCategory = 
  | keyof Omit<Revenue, 'id' | 'date'> 
  | keyof Omit<Expense, 'id' | 'date'>;

export interface DailyTransaction {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'revenue' | 'expense';
  categorie: TransactionCategory;
  montant: number;
  description: string;
  clientNom?: string;
}

export interface Revenue {
  id: string;
  date: string; // ISO Month YYYY-MM
  consultations: number;
  vaccinations: number;
  chirurgies: number;
  sterilisations: number;
  imagerie: number;
  laboratoire: number;
  ventesMedicaments: number;
  ventesAliments: number;
  honorairesDivers: number;
  assurances: number;
}

export interface Expense {
  id: string;
  date: string; // ISO Month YYYY-MM
  achatMedicaments: number;
  fournituresMedicales: number;
  achatNourriture: number;
  achatRevente: number;
  fraisLabo: number;
  entretienMateriel: number;
  totalSalaires: number; // Champ ajouté pour enregistrer les salaires validés
  loyer: number;
  fluides: number;
  assurancePro: number;
  honoraires: number;
  tel: number;
  carburant: number;
  fraisBancaires: number;
  autresFrais: number;
}

export interface StockItem {
  id: string;
  nom: string;
  categorie: 'Médicament' | 'Aliment';
  quantite: number;
  seuilAlerte: number;
  prixAchat: number;
  prixVente: number;
  dateEntree: string;
  dateUpdate: string;
  remarques: string;
}

export interface AppState {
  isAuthenticated: boolean;
  clients: Client[];
  employees: Employee[];
  dailyTransactions: DailyTransaction[];
  revenues: Revenue[];
  expenses: Expense[];
  stock: StockItem[];
}
