import { Routes } from '@angular/router';
import { LoginPage } from './pages/login-page/login-page';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { EditPropertyPage } from './pages/edit-property-page/edit-property-page';
import { CreatePropertyPage } from './pages/create-property-page/create-property-page';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginPage,
    },
    {
        path: 'dashboard',
        component: DashboardPage,
    },
    {
        path: 'edit-property',
        component: EditPropertyPage,
    },
    {
        path: 'create-property',
        component: CreatePropertyPage,
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];
