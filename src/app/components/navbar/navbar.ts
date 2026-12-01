import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private conferenceService = inject(ConferenceService);

  get nbConferences(): number {
    return this.conferenceService.getUpcoming().length;
  }
}