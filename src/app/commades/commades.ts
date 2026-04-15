import { CommonModule } from '@angular/common';
import { ReturnStatement } from '@angular/compiler';
import { Component } from '@angular/core';

@Component({
  selector: 'app-commades',
  imports: [CommonModule],
  templateUrl: './commades.html',
  styleUrl: './commades.css',
})

export class Commades {
annulerCommande(id: number): void {
  const com = this.commades.find(com => com.id === id);
  if (com) {
    com.status = 'annulé';
    com.progression = 0;
  }

}
  commades: Commande[] = [
    { id: 1, client: 'Alice', plat: 1, status: 'en cours', progression: 20, tempsAttente: 15 },
    { id: 2, client: 'Bob', plat: 2, status: 'en cours', progression: 50, tempsAttente: 10 },
    { id: 3, client: 'Charlie', plat: 3, status: 'terminé', progression: 100, tempsAttente: 0 },
    { id: 4, client: 'David', plat: 4, status: 'en cours', progression: 70, tempsAttente: 5 },
    { id: 5, client: 'Eve', plat: 5, status: 'en cours', progression: 10, tempsAttente: 20 }
  ];
  // permet de utiliser pour le ng style pour changer la couleur de la progression
  getCouleurProgression(progression: number):   string   {
    if (progression < 30) {
      return '#ef4444';
    }
    if (progression < 70) {
      return '#f59e0b';
    }
    return '#16a34a';
  }
lancerPreparation(id: number):void {
  
  const com =this.commades.find(com => com.id === id);
  if (com) {
    com.status = 'en cours';
    com.progression = 30;
  }
else{
  return ;
}

  
}

avancerPreparation(id: number):void {
  const com =this.commades.find(com => com.id === id);
  if (!com) return;
  com.progression=Math.min(100, com.progression + 20);
  if (com.progression === 100) {
    com.status = 'terminé';

 
  }



}


// ============================================================
  // MÉTHODE BONUS : getStats()
  // Retourne le comptage par statut pour la barre de stats en haut.
  // Utilisé dans le HTML pour afficher les 4 chiffres.
  // ============================================================
  getStats() {
    return {
      attente:    this.commades.filter(c => c.status === 'en_attente').length,
      preparation: this.commades.filter(c => c.status === 'en cours').length,
      livrees:    this.commades.filter(c => c.status === 'terminé').length,
      annulees:   this.commades.filter(c => c.status === 'annulé').length,
    };
  }
}

interface Commande {
id: number;
client: string;
plat: number;
status: 'en cours' | 'terminé' | 'annulé'| 'en_attente';
progression: number;
tempsAttente: number;

}
