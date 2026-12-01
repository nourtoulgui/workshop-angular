import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  conferences: Conference[] = [
    { id: 1, title: 'Angular 21 Conference', description: 'Nouveautés Angular 21',
      date: new Date('2027-11-15'), place: 'Tunis', maxParticipants: 100, nbParticipants: 75 },
    { id: 2, title: 'Signals Workshop', description: 'Atelier sur les signals',
      date: new Date('2027-11-30'), place: 'Ariana', maxParticipants: 30, nbParticipants: 24 },
    { id: 3, title: 'Web Conference', description: 'Tendances du web',
      date: new Date('2027-11-20'), place: 'Sousse', maxParticipants: 50, nbParticipants: 50 },
    { id: 4, title: 'JavaScript Days', description: 'Édition 2025',
      date: new Date('2025-03-10'), place: 'Sfax', maxParticipants: 80, nbParticipants: 40 },
  ];

  getUpcoming(): Conference[] {
    const today = new Date();
    return this.conferences.filter((c) => c.date >= today);
  }
}