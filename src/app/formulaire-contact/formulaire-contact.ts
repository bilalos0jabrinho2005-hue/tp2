// formulaire-contact.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
@Component({
selector: 'app-formulaire-contact',
standalone: true,
imports: [FormsModule, CommonModule],
templateUrl: './formulaire-contact.html',
})
export class FormulaireContactComponent {
nom: string = '';
email: string = '';
telephone: string = '';
// Déclarer l'événement à émettre
@Output() contactSauvegarde = new EventEmitter<Contact>();
sauvegarder(): void {
// Vérifier que les champs obligatoires sont remplis
if (this.nom.trim() && this.email.trim()) {
// Émettre le contact vers le parent
this.contactSauvegarde.emit({
nom: this.nom,
email: this.email,
telephone: this.telephone});
// Réinitialiser le formulaire
this.nom = this.email = this.telephone = '';
} else {
alert('Veuillez remplir le nom et l\'email.');
}
}
}