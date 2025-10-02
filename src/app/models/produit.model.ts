export interface Produit {
  id: number;
  code: string;
  libelle: string;
  prix_base: number;
  unite?: string;
  tva?: number;
  stock_min?: number;
}

export interface BaremePrix {
  id: number;
  produit_id: number;
  type_client: string;
  prix: number;
  remise?: number;
}

export interface StockVan {
  id: number;
  produit_id: number;
  quantite: number;
  vendeur_id: number;
  date_chargement: string;
  produit?: Produit;
}