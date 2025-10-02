import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

private apiUrl = 'http://localhost/ucb_api/public/api';

  constructor(private http: HttpClient) { }

  login(credentials: {email: string, password: string}): Observable<any> {
    // Simulation de connexion pour test interface
    return new Observable(observer => {
      setTimeout(() => {
        if (credentials.email && credentials.password) {
          observer.next({ success: true, user: { name: 'Vendeur Test' } });
        } else {
          observer.error({ message: 'Identifiants requis' });
        }
        observer.complete();
      }, 1000);
    });
  }
}
