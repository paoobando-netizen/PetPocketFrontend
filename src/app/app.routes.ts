import { Routes } from '@angular/router';
import { Pets } from './page/pets/pets';


export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./page/login/login').then(m => m.Login)

    },
    { path: 
        'register', loadComponent: () => import('./page/register/register').then(m => m.Register)
    },
    { 
        path: '',
        redirectTo: 'login', 
        pathMatch: 'full' 
    },

    {
        path: 'mascotas',
        component: Pets
    }
];
