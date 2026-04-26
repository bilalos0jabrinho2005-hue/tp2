// liste-contacts.ts
import { Component, Input, Output, EventEmitter, OnInit, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
 selector: 'app-liste-contacts',
 standalone: true,
 imports: [CommonModule, FormsModule], // Nécessaire pour *ngIf, *ngFor et [(ngModel)]
 templateUrl: './liste-contact.html',
})
export class ListeContacts implements OnInit, OnChanges, OnDestroy {
 // Reçoit le tableau de contacts depuis le parent
 @Input() contacts: Contact[] = [];
 @Output() contactSupprime = new EventEmitter<number>();
 
 dateChargement: string = '';
 nombreAjouts: number = 0;
 recherche: string = '';

 // constructor : UNIQUEMENT pour l'injection de services
 constructor() {
 console.log('[1] constructor() appelé');
 // NE PAS accéder aux @Input() ici - ils ne sont pas encore remplis !
 }

 // ngOnInit : tout le reste de l'initialisation
 ngOnInit(): void {
 console.log('[2] ngOnInit() appelé');
 console.log(` Contacts reçus : ${this.contacts.length}`);
 // Enregistrer l'heure de chargement
 this.dateChargement = new Date().toLocaleTimeString('fr-FR');
 }

 // Appelé à CHAQUE fois que contacts[] change
 ngOnChanges(changes: SimpleChanges): void {
 if (changes['contacts']) {
 const avant = changes['contacts'].previousValue;
 const apres = changes['contacts'].currentValue;
 const premier = changes['contacts'].firstChange;
 console.log('ngOnChanges() appelé');
 console.log(' Premier appel ?', premier);
 console.log(' Avant :', avant?.length ?? 0, 'contact(s)');
 console.log(' Après :', apres?.length ?? 0, 'contact(s)');
 if (!premier) this.nombreAjouts++;
 }
 }

 // ngOnDestroy : libérer les ressources
 ngOnDestroy(): void {
 console.log('[3] ngOnDestroy() appelé — nettoyage');
 }

 // Getter pour les contacts filtrés
 get contactsFiltres(): Contact[] {
 if (!this.recherche.trim()) return this.contacts;
 const terme = this.recherche.toLowerCase();
 return this.contacts.filter(c =>
 c.nom.toLowerCase().includes(terme) ||
 c.email.toLowerCase().includes(terme)
 );
 }

 // Méthode pour supprimer un contact
 supprimer(index: number): void {
 if (confirm('Confirmer la suppression ?')) {
 this.contactSupprime.emit(index);
 }
 }
}