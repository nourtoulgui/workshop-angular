import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { Notifications } from './components/notifications/notifications';
import { Profile } from './components/profile/profile';
import { ErrorPage } from './components/error-page/error-page';

export const routes: Routes = [
  { path: '', redirectTo: 'conflist', pathMatch: 'full' },

  {
    path: 'conflist',
    component: ConferenceList,
    children: [
      {
        path: 'inscription/:id/:title',
        loadComponent: () =>
          import('./components/inscription-conference/inscription-conference')
            .then((m) => m.InscriptionConference),
      },
    ],
  },

  {
    path: 'friends',
    loadComponent: () =>
      import('./components/friends-list/friends-list').then((m) => m.FriendsList),
  },

  { path: 'notif', component: Notifications },
  { path: 'profile', component: Profile },

  {
    path: 'inscription/:id/:title',
    loadComponent: () =>
      import('./components/inscription-conference/inscription-conference')
        .then((m) => m.InscriptionConference),
  },

  { path: '**', component: ErrorPage },
];