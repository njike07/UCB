import { Injectable } from '@angular/core';
import { Vente } from '../models/vente.model';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  constructor() {}

  async exporterVentesExcel(ventes: Vente[], dateDebut: string, dateFin: string): Promise<string> {
    try {
      const csvData = this.genererCSV(ventes);
      const fileName = `ventes_${dateDebut}_${dateFin}.csv`;
      
      // TODO: Utiliser une librairie comme xlsx pour générer un vrai fichier Excel
      // Pour le moment, on génère du CSV
      
      await this.sauvegarderFichier(csvData, fileName);
      return fileName;
      
    } catch (error) {
      console.error('Erreur export Excel:', error);
      throw error;
    }
  }

  private genererCSV(ventes: Vente[]): string {
    const headers = [
      'Date',
      'N° Document',
      'Client',
      'Produit',
      'Quantité',
      'Prix Unitaire',
      'Montant',
      'Mode Paiement',
      'Total HT',
      'Total TTC'
    ];

    let csv = headers.join(';') + '\n';

    ventes.forEach(vente => {
      if (vente.details) {
        vente.details.forEach(detail => {
          const ligne = [
            new Date(vente.date).toLocaleDateString('fr-FR'),
            vente.numero_doc,
            vente.client?.nom || '',
            detail.produit?.libelle || '',
            detail.quantite,
            detail.prix_unitaire,
            detail.montant,
            vente.mode_paiement,
            vente.total_ht,
            vente.total_ttc
          ];
          csv += ligne.join(';') + '\n';
        });
      } else {
        // Ligne sans détails
        const ligne = [
          new Date(vente.date).toLocaleDateString('fr-FR'),
          vente.numero_doc,
          vente.client?.nom || '',
          '',
          '',
          '',
          '',
          vente.mode_paiement,
          vente.total_ht,
          vente.total_ttc
        ];
        csv += ligne.join(';') + '\n';
      }
    });

    return csv;
  }

  private async sauvegarderFichier(contenu: string, nomFichier: string): Promise<void> {
    // TODO: Utiliser Capacitor Filesystem pour sauvegarder le fichier
    console.log('Fichier sauvegardé:', nomFichier);
    console.log('Contenu:', contenu);
  }

  async partagerFichier(nomFichier: string): Promise<void> {
    // TODO: Utiliser Capacitor Share pour partager le fichier
    console.log('Partage du fichier:', nomFichier);
  }

  genererRapportJournalier(ventes: Vente[], date: string): any {
    const totalVentes = ventes.length;
    const chiffreAffaires = ventes.reduce((sum, vente) => sum + vente.total_ttc, 0);
    
    const ventesParMode = ventes.reduce((acc, vente) => {
      acc[vente.mode_paiement] = (acc[vente.mode_paiement] || 0) + vente.total_ttc;
      return acc;
    }, {} as any);

    const produitsVendus = ventes.reduce((acc, vente) => {
      if (vente.details) {
        vente.details.forEach(detail => {
          const produit = detail.produit?.libelle || 'Produit inconnu';
          acc[produit] = (acc[produit] || 0) + detail.quantite;
        });
      }
      return acc;
    }, {} as any);

    return {
      date,
      totalVentes,
      chiffreAffaires,
      ventesParMode,
      produitsVendus
    };
  }
}