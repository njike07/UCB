import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { VenteService } from '../../services/vente.service';
import { ClientService } from '../../services/client.service';
import { Client } from '../../models/client.model';
import { Vente, VenteDetail, ModePaiement } from '../../models/vente.model';
import { Produit, BaremePrix, StockVan } from '../../models/produit.model';

@Component({
  selector: 'app-vente',
  templateUrl: './vente.page.html',
  styleUrls: ['./vente.page.scss'],
  standalone: false
})
export class VentePage implements OnInit {
  clientSelectionne: Client | null = null;
  clients: Client[] = [];
  produits: Produit[] = [];
  stockVan: StockVan[] = [];
  baremes: BaremePrix[] = [];
  modePaiements: ModePaiement[] = [];
  
  lignesVente: VenteDetail[] = [];
  totalHT: number = 0;
  totalTTC: number = 0;
  modePaiementSelectionne: string = 'CASH';

  constructor(
    private venteService: VenteService,
    private clientService: ClientService,
    private alertController: AlertController,
    private toastController: ToastController,
    private router: Router
  ) {}

  ngOnInit() {
    this.modePaiements = this.venteService.getModePaiements();
    this.loadData();
  }

  loadData() {
    this.clientService.clients$.subscribe(clients => this.clients = clients);
    this.produits = JSON.parse(localStorage.getItem('produits') || '[]');
    this.stockVan = JSON.parse(localStorage.getItem('stockVan') || '[]');
    this.baremes = JSON.parse(localStorage.getItem('baremes') || '[]');
  }

  async selectionnerClient() {
    const alert = await this.alertController.create({
      header: 'Sélectionner un client',
      inputs: this.clients.map(client => ({
        name: 'client',
        type: 'radio',
        label: `${client.nom} (${client.code})`,
        value: client
      })),
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Sélectionner',
          handler: (client) => {
            this.clientSelectionne = client;
          }
        }
      ]
    });
    await alert.present();
  }

  async ajouterProduit() {
    const alert = await this.alertController.create({
      header: 'Ajouter un produit',
      inputs: [
        { name: 'code', type: 'text', placeholder: 'Code produit' },
        { name: 'quantite', type: 'number', placeholder: 'Quantité', min: 1 }
      ],
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Ajouter',
          handler: (data) => {
            if (data.code && data.quantite && this.clientSelectionne) {
              this.ajouterLigneVente(data.code, parseInt(data.quantite));
            }
          }
        }
      ]
    });
    await alert.present();
  }

  ajouterLigneVente(codeProduit: string, quantite: number) {
    const produit = this.produits.find(p => p.code === codeProduit);
    if (!produit) {
      this.showToast('Produit non trouvé');
      return;
    }

    const stock = this.stockVan.find(s => s.produit_id === produit.id);
    if (!stock || stock.quantite < quantite) {
      this.showToast('Stock insuffisant');
      return;
    }

    const prixUnitaire = this.venteService.calculerPrix(
      produit.id, 
      this.clientSelectionne!.type, 
      this.baremes
    );

    const montant = this.venteService.calculerMontantLigne(quantite, prixUnitaire);

    const ligne: VenteDetail = {
      produit_id: produit.id,
      quantite: quantite,
      prix_unitaire: prixUnitaire,
      montant: montant,
      produit: produit
    };

    this.lignesVente.push(ligne);
    this.calculerTotaux();
  }

  calculerTotaux() {
    this.totalHT = this.lignesVente.reduce((sum, ligne) => sum + ligne.montant, 0);
    this.totalTTC = this.totalHT * 1.18; // TVA 18%
  }

  supprimerLigne(index: number) {
    this.lignesVente.splice(index, 1);
    this.calculerTotaux();
  }

  async validerVente() {
    if (!this.clientSelectionne || this.lignesVente.length === 0) {
      this.showToast('Veuillez sélectionner un client et ajouter des produits');
      return;
    }

    const vente: Vente = {
      numero_doc: this.venteService.genererNumeroDocument(),
      client_id: this.clientSelectionne.id!,
      vendeur_id: 1, // À récupérer depuis le service d'auth
      date: new Date().toISOString(),
      mode_paiement: this.modePaiementSelectionne,
      total_ht: this.totalHT,
      total_ttc: this.totalTTC,
      details: this.lignesVente
    };

    this.venteService.createVente(vente).subscribe({
      next: async (venteCreee) => {
        await this.showToast('Vente enregistrée avec succès');
        // Imprimer le reçu
        this.imprimerRecu(venteCreee);
        // Réinitialiser
        this.reinitialiserVente();
      },
      error: (err) => {
        console.error('Erreur création vente:', err);
        this.showToast('Erreur lors de l\'enregistrement');
      }
    });
  }

  imprimerRecu(vente: Vente) {
    // TODO: Implémenter l'impression Bluetooth
    console.log('Impression du reçu:', vente);
  }

  reinitialiserVente() {
    this.clientSelectionne = null;
    this.lignesVente = [];
    this.totalHT = 0;
    this.totalTTC = 0;
    this.modePaiementSelectionne = 'CASH';
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom'
    });
    toast.present();
  }
}