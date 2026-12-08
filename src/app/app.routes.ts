import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './components/notifications/notifications';
import { Profile } from './components/profile/profile';
import { ErrorPage } from './components/error-page/error-page';
import { InscriptionConference } from './components/inscription-conference/inscription-conference';

export const routes: Routes = [
  { path: '', redirectTo: 'conflist', pathMatch: 'full' },
  {
    path: 'conflist',
    component: ConferenceList,
    children: [
      { path: 'inscription/:id/:title', component: InscriptionConference },
    ],
  },
  { path: 'friends', component: FriendsList },
  { path: 'notif', component: Notifications },
  { path: 'profile', component: Profile },
  { path: 'inscription/:id/:title', component: InscriptionConference },
  { path: '**', component: ErrorPage },
];