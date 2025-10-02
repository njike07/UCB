import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Vente, VenteDetail, ModePaiement } from '../models/vente.model';
import { BaremePrix } from '../models/produit.model';

@Injectable({
  providedIn: 'root'
})
export class VenteService {
  private apiUrl = 'http://localhost/ucb_api/public/api';
  private ventesSubject = new BehaviorSubject<Vente[]>([]);
  public ventes$ = this.ventesSubject.asObservable();

  constructor(private http: HttpClient) {}

  createVente(vente: Vente): Observable<Vente> {
    return new Observable(observer => {
      const newVente = { ...vente, id: Date.now() };
      const ventes = this.ventesSubject.value;
      ventes.push(newVente);
      this.ventesSubject.next(ventes);
      observer.next(newVente);
      observer.complete();
    });
  }

  getVentesJour(date: string): Observable<Vente[]> {
    return new Observable(observer => {
      observer.next(this.ventesSubject.value);
      observer.complete();
    });
  }

  getModePaiements(): ModePaiement[] {
    return [
      { code: 'CASH', libelle: 'Espèces' },
      { code: 'CREDIT', libelle: 'Crédit' },
      { code: 'CHEQUE', libelle: 'Chèque' },
      { code: 'VIREMENT', libelle: 'Virement' }
    ];
  }

  calculerPrix(produitId: number, typeClient: string, baremes: BaremePrix[]): number {
    const bareme = baremes.find(b => 
      b.produit_id === produitId && b.type_client === typeClient
    );
    return bareme ? bareme.prix : 0;
  }

  calculerMontantLigne(quantite: number, prixUnitaire: number, remise: number = 0): number {
    const montantBrut = quantite * prixUnitaire;
    return montantBrut - (montantBrut * remise / 100);
  }

  genererNumeroDocument(): string {
    const now = new Date();
    const timestamp = now.getTime().toString().slice(-6);
    return `VTE${timestamp}`;
  }

  updateLocalVentes(ventes: Vente[]) {
    this.ventesSubject.next(ventes);
  }
}