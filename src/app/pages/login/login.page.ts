import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SyncService } from '../../services/sync.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone:false
})
export class LoginPage {

  credentials = {
    email: '',
    password: ''
  };

  errorMessage = '';

  constructor(private authService: AuthService,
              private syncService: SyncService,
              private router: Router) { }

  login() {
    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {
        console.log('Connexion réussie', res);

        // Synchronisation initiale après login
        this.syncService.syncInitialData().subscribe({
          next: (data) => {
            console.log('Données synchronisées', data);

            // Redirection vers le Dashboard (tab1)
            this.router.navigate(['/tabs/tab1']);
          },
          error: (err) => {
            this.errorMessage = 'Erreur lors de la synchronisation';
            console.error(err);
          }
        });
      },
      error: (err) => {
        this.errorMessage = 'Identifiant ou mot de passe incorrect';
        console.error(err);
      }
    });
  }
}
