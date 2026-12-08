import { Component, inject, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  private router = inject(Router);

  conference = input<Conference | null>(null);
  register = output<Conference>();

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  // Bouton bleu : inscription réussie, puis redirection automatique
  inscrire(): void {
    const c = this.conference();
    if (!c) return;
    this.register.emit(c);
    this.router.navigate(['/conflist/inscription', c.id, c.title]);
  }
}