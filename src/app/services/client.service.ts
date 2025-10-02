import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Client, TypeClient } from '../models/client.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private apiUrl = 'http://localhost/ucb_api/public/api';
  private clientsSubject = new BehaviorSubject<Client[]>([]);
  public clients$ = this.clientsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getClients(): Observable<Client[]> {
    return new Observable(observer => {
      observer.next(this.clientsSubject.value);
      observer.complete();
    });
  }

  getTypesClient(): Observable<TypeClient[]> {
    const types = JSON.parse(localStorage.getItem('typesClient') || '[]');
    return new Observable(observer => {
      observer.next(types);
      observer.complete();
    });
  }

  createClient(client: Client): Observable<Client> {
    return new Observable(observer => {
      const newClient = { ...client, id: Date.now() };
      observer.next(newClient);
      observer.complete();
    });
  }

  updateClient(id: number, client: Client): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/clients/${id}`, client);
  }

  searchClients(term: string): Client[] {
    const clients = this.clientsSubject.value;
    return clients.filter(client => 
      client.nom.toLowerCase().includes(term.toLowerCase()) ||
      client.code.toLowerCase().includes(term.toLowerCase())
    );
  }

  updateLocalClients(clients: Client[]) {
    this.clientsSubject.next(clients);
  }
}