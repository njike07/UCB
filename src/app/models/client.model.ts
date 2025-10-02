export interface Client {
  id?: number;
  code: string;
  nom: string;
  type: string;
  adresse?: string;
  telephone?: string;
  email?: string;
  credit_limite?: number;
  created_at?: string;
}

export interface TypeClient {
  id: number;
  libelle: string;
  remise_default?: number;
}