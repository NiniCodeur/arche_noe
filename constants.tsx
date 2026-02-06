
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Package, 
  BarChart3,
  CalendarClock,
  Plus,
  Search,
  Download,
  Trash2,
  Edit,
  CheckCircle2,
  AlertCircle,
  ShoppingCart,
  MinusCircle,
  UserRoundCog,
  Ship,
  Dog,
  Cat,
  LogOut,
  Stethoscope,
  Receipt
} from 'lucide-react';

export const NAVIGATION = [
  { id: 'dashboard', label: 'Tableau de bord', icon: <LayoutDashboard size={20} /> },
  { id: 'daily', label: 'Journal de Caisse', icon: <CalendarClock size={20} /> },
  { id: 'clients', label: 'Clients & Animaux', icon: <Users size={20} /> },
  { id: 'employees', label: 'Personnel (RH)', icon: <UserRoundCog size={20} /> },
  { id: 'finances', label: 'Bilans Mensuels', icon: <TrendingUp size={20} /> },
  { id: 'stock', label: 'Gestion Stock', icon: <Package size={20} /> },
  { id: 'stats', label: 'Statistiques', icon: <BarChart3 size={20} /> },
];

export const ICONS = {
  Plus: <Plus size={18} />,
  Search: <Search size={18} />,
  Download: <Download size={18} />,
  Trash: <Trash2 size={18} />,
  Edit: <Edit size={18} />,
  Check: <CheckCircle2 size={18} />,
  Alert: <AlertCircle size={18} />,
  Revenue: <TrendingUp size={18} />,
  Expense: <TrendingDown size={18} />,
  Sell: <ShoppingCart size={16} />,
  Buy: <MinusCircle size={16} />,
  Logout: <LogOut size={18} />,
  Ship: <Ship size={24} />,
  Dog: <Dog size={16} />,
  Cat: <Cat size={16} />,
  Medical: <Stethoscope size={18} />,
  Bill: <Receipt size={18} />
};

export const REVENUE_CATEGORIES = [
  { id: 'consultations', label: 'Consultations' },
  { id: 'vaccinations', label: 'Vaccinations' },
  { id: 'chirurgies', label: 'Chirurgies' },
  { id: 'sterilisations', label: 'Stérilisations' },
  { id: 'imagerie', label: 'Imagerie (Radio/Echo)' },
  { id: 'laboratoire', label: 'Analyses Labo' },
  { id: 'ventesMedicaments', label: 'Ventes Médicaments' },
  { id: 'ventesAliments', label: 'Ventes Aliments' },
  { id: 'honorairesDivers', label: 'Honoraires Divers' },
  { id: 'assurances', label: 'Remb. Assurances' },
];

export const MEDICAL_EXPENSES = [
  { id: 'achatMedicaments', label: 'Achats Médicaments' },
  { id: 'fournituresMedicales', label: 'Fournitures Médicales' },
  { id: 'achatNourriture', label: 'Achats Nourriture' },
  { id: 'achatRevente', label: 'Achats Produits Revente' },
  { id: 'fraisLabo', label: 'Frais Laboratoires' },
  { id: 'entretienMateriel', label: 'Entretien Matériel' },
];

export const GENERAL_EXPENSES = [
  { id: 'loyer', label: 'Loyer' },
  { id: 'fluides', label: 'Eau / Elec / Internet' },
  { id: 'assurancePro', label: 'Assurance Professionnelle' },
  { id: 'honoraires', label: 'Honoraires' },
  { id: 'tel', label: 'Abonnement Téléphone' },
  { id: 'carburant', label: 'Carburant' },
  { id: 'fraisBancaires', label: 'Frais Bancaires' },
  { id: 'autresFrais', label: 'Autres Frais Généraux' },
];

export const EXPENSE_CATEGORIES = [...MEDICAL_EXPENSES, ...GENERAL_EXPENSES];
