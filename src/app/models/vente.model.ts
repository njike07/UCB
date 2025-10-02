export interface Vente {
  id?: number;
  numero_doc: string;
  client_id: number;
  vendeur_id: number;
  date: string;
  mode_paiement: string;
  total_ht: number;
  total_ttc: number;
  remise_total?: number;
  statut?: string;
  client?: any;
  details?: VenteDetail[];
}

export interface VenteDetail {
  id?: number;
  vente_id?: number;
  produit_id: number;
  quantite: number;
  prix_unitaire: number;
  montant: number;
  remise?: number;
  produit?: any;
}

export interface ModePaiement {
  code: string;
  libelle: string;
}