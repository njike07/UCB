import { Component, OnInit } from '@angular/core';
import { VenteService } from '../services/vente.service';
import { ExportService } from '../services/export.service';
import { Vente } from '../models/vente.model';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  ventesJour: Vente[] = [];
  statistiques = {
    nombreVentes: 0,
    chiffreAffaires: 0,
    derniereSynchro: new Date()
  };

  constructor(
    private venteService: VenteService,
    private exportService: ExportService
  ) {}

  ngOnInit() {
    this.chargerStatistiques();
  }

  chargerStatistiques() {
    const aujourdhui = new Date().toISOString().split('T')[0];
    
    this.venteService.getVentesJour(aujourdhui).subscribe({
      next: (ventes) => {
        this.ventesJour = ventes;
        this.statistiques.nombreVentes = ventes.length;
        this.statistiques.chiffreAffaires = ventes.reduce(
          (sum, vente) => sum + vente.total_ttc, 0
        );
      },
      error: (err) => console.error('Erreur chargement statistiques:', err)
    });
  }

  async exporterJournee() {
    const aujourdhui = new Date().toISOString().split('T')[0];
    try {
      const fileName = await this.exportService.exporterVentesExcel(
        this.ventesJour, 
        aujourdhui, 
        aujourdhui
      );
      console.log('Export réussi:', fileName);
    } catch (error) {
      console.error('Erreur export:', error);
    }
  }
}
