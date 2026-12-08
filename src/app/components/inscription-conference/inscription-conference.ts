import { Component, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-inscription-conference',
  imports: [ReactiveFormsModule],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {
  // Paramètres reçus depuis l'URL
  id = input<string>();
  title = input<string>();

  submitted = false;

  // Le formulaire réactif : un FormGroup contenant 3 FormControl
  inscriptionForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  onSubmit(): void {
    if (this.inscriptionForm.invalid) {
      this.inscriptionForm.markAllAsTouched();
      return;
    }
    console.log('Inscription :', this.inscriptionForm.value);
    this.submitted = true;
  }
}