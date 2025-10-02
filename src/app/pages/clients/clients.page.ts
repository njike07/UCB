import { Component, OnInit } from '@angular/core';
import { ModalController, AlertController } from '@ionic/angular';
import { ClientService } from '../../services/client.service';
import { Client, TypeClient } from '../../models/client.model';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.page.html',
  styleUrls: ['./clients.page.scss'],
  standalone: false
})
export class ClientsPage implements OnInit {
  clients: Client[] = [];
  typesClient: TypeClient[] = [];
  searchTerm: string = '';
  filteredClients: Client[] = [];

  constructor(
    private clientService: ClientService,
    private modalController: ModalController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadClients();
    this.loadTypesClient();
  }

  loadClients() {
    this.clientService.getClients().subscribe({
      next: (clients) => {
        this.clients = clients;
        this.filteredClients = clients;
        this.clientService.updateLocalClients(clients);
      },
      error: (err) => console.error('Erreur chargement clients:', err)
    });
  }

  loadTypesClient() {
    this.clientService.getTypesClient().subscribe({
      next: (types) => this.typesClient = types,
      error: (err) => console.error('Erreur chargement types:', err)
    });
  }

  filterClients() {
    if (this.searchTerm.trim() === '') {
      this.filteredClients = this.clients;
    } else {
      this.filteredClients = this.clientService.searchClients(this.searchTerm);
    }
  }

  async ajouterClient() {
    const alert = await this.alertController.create({
      header: 'Nouveau Client',
      inputs: [
        { name: 'code', type: 'text', placeholder: 'Code client' },
        { name: 'nom', type: 'text', placeholder: 'Nom du client' },
        { name: 'telephone', type: 'tel', placeholder: 'Téléphone' },
        { name: 'adresse', type: 'textarea', placeholder: 'Adresse' }
      ],
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Créer',
          handler: (data) => {
            if (data.code && data.nom) {
              const nouveauClient: Client = {
                code: data.code,
                nom: data.nom,
                type: 'STANDARD',
                telephone: data.telephone,
                adresse: data.adresse
              };
              this.creerClient(nouveauClient);
            }
          }
        }
      ]
    });
    await alert.present();
  }

  creerClient(client: Client) {
    this.clientService.createClient(client).subscribe({
      next: (nouveauClient) => {
        this.clients.push(nouveauClient);
        this.filteredClients = this.clients;
        this.clientService.updateLocalClients(this.clients);
      },
      error: (err) => console.error('Erreur création client:', err)
    });
  }
}