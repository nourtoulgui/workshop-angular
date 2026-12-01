import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './components/notifications/notifications';
import { Profile } from './components/profile/profile';
import { ErrorPage } from './components/error-page/error-page';

export const routes: Routes = [
  { path: '', redirectTo: 'conflist', pathMatch: 'full' },
  { path: 'conflist', component: ConferenceList },
  { path: 'friends', component: FriendsList },
  { path: 'notif', component: Notifications },
  { path: 'profile', component: Profile },
  { path: '**', component: ErrorPage },
];