import { Component, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private conferenceService = inject(ConferenceService);

  searchText = '';
  selectedConference: Conference | null = null;

  get filteredConferences(): Conference[] {
    const search = this.searchText.trim().toLowerCase();
    return this.conferenceService
      .getUpcoming()
      .filter((c) => c.title.toLowerCase().includes(search));
  }

  selectConference(c: Conference): void {
    this.selectedConference = c;
  }

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  buttonClass(c: Conference): string {
    const reste = this.remainingPlaces(c);
    if (reste === 0) return 'btn-red';
    if (reste < 10) return 'btn-orange';
    return 'btn-green';
  }

  register(c: Conference): void {
    if (this.remainingPlaces(c) > 0) {
      c.nbParticipants++;
    }
  }
}