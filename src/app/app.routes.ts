import { Routes } from '@angular/router';
import { LoginPage } from './pages/login-page/login-page';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { EditPropertyPage } from './pages/edit-property-page/edit-property-page';
import { CreatePropertyPage } from './pages/create-property-page/create-property-page';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginPage,
    },
    {
        path: 'dashboard',
        component: DashboardPage,
        canActivate: [authGuard],
    },
    {
        path: 'edit-property',
        component: EditPropertyPage,
        canActivate: [authGuard],
    },
    {
        path: 'create-property',
        component: CreatePropertyPage,
        canActivate: [authGuard],
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];
