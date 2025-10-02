import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ClientService } from './client.service';
import { VenteService } from './vente.service';

@Injectable({
  providedIn: 'root'
})
export class SyncService {

  private apiUrl = 'http://localhost/ucb_api/public/api';

  constructor(
    private http: HttpClient,
    private clientService: ClientService,
    private venteService: VenteService
  ) { }

  syncInitialData(): Observable<any> {
    // Données de test pour l'interface
    const mockData = {
      clients: [
        { id: 1, code: 'C001', nom: 'Client Test 1', type: 'STANDARD', telephone: '77123456' },
        { id: 2, code: 'C002', nom: 'Client VIP', type: 'VIP', telephone: '77654321' }
      ],
      produits: [
        { id: 1, code: 'COCA33', libelle: 'Coca-Cola 33cl', prix_base: 300 },
        { id: 2, code: 'FANTA33', libelle: 'Fanta Orange 33cl', prix_base: 300 }
      ],
      baremes: [
        { id: 1, produit_id: 1, type_client: 'STANDARD', prix: 300 },
        { id: 2, produit_id: 1, type_client: 'VIP', prix: 285 }
      ],
      stockVan: [
        { id: 1, produit_id: 1, quantite: 50, vendeur_id: 1 },
        { id: 2, produit_id: 2, quantite: 30, vendeur_id: 1 }
      ],
      typesClient: [
        { id: 1, libelle: 'STANDARD' },
        { id: 2, libelle: 'VIP' }
      ]
    };

    return new Observable(observer => {
      setTimeout(() => {
        this.clientService.updateLocalClients(mockData.clients);
        localStorage.setItem('produits', JSON.stringify(mockData.produits));
        localStorage.setItem('baremes', JSON.stringify(mockData.baremes));
        localStorage.setItem('stockVan', JSON.stringify(mockData.stockVan));
        localStorage.setItem('typesClient', JSON.stringify(mockData.typesClient));
        observer.next(mockData);
        observer.complete();
      }, 500);
    });
  }

  syncVentes(ventes: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/sync-ventes`, { ventes });
  }

  getDataFromStorage(key: string): any[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  clearLocalData(): void {
    localStorage.removeItem('produits');
    localStorage.removeItem('baremes');
    localStorage.removeItem('stockVan');
    localStorage.removeItem('typesClient');
  }
}
