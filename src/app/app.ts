import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormulaireContactComponent }
 from './formulaire-contact/formulaire-contact';
import { ListeContacts }
 from './liste-contact/liste-contact';
import { Contact } from './contact.interface';

@Component({
 selector: 'app-root',
 standalone: true,
 imports: [FormulaireContactComponent, ListeContacts, CommonModule],
 template: `
 <header>
 <h1>Gestionnaire de Contacts</h1>
 <span>{{ messageStatut }}</span>
 </header>
 <app-formulaire-contact 
   (contactSauvegarde)="ajouterContact($event)">
 </app-formulaire-contact>
 <app-liste-contacts 
   [contacts]="mesContacts"
   (contactSupprime)="supprimerContact($event)">
 </app-liste-contacts>
 `
})
export class AppComponent implements OnInit {
 mesContacts: Contact[] = [];

 // constructor : injection uniquement (vide ici)
 constructor() { }

 // ngOnInit : initialisation des données
 ngOnInit(): void {
 // Pré-remplir avec 2 contacts démo
 this.mesContacts = [
 { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
 { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
 ];
 console.log('AppComponent initialisé avec', this.mesContacts.length, 'contacts');
 }

 ajouterContact(contact: Contact): void {
 this.mesContacts = [...this.mesContacts, contact]; // Nouvelle référence !
 console.log('Contact ajouté :', contact);
 }

 supprimerContact(index: number): void {
 this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
 console.log(`Contact ${index} supprimé. Reste : ${this.mesContacts.length}`);
 }

 get nombreContacts(): number {
 return this.mesContacts.length;
 }

 get messageStatut(): string {
 if (this.mesContacts.length === 0) return 'Carnet vide';
 if (this.mesContacts.length === 1) return '1 contact';
 return `${this.mesContacts.length} contacts`;
 }
}
