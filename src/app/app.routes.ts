import { Routes } from '@angular/router';
import { Login } from './views/login/login';
import { Chats } from './views/chats/chats';
import { authGuard } from '../guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'chats', component: Chats, canActivate: [authGuard] },
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];