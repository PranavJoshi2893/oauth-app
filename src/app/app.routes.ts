import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';

export const routes: Routes = [
    {
        path: "", loadComponent: () => import('./layout/auth/auth').then(m => m.Auth), children: [
            {path:"",pathMatch:"full",redirectTo:"login"},
            {path:"login",component:Login},
            {path:"signup",component:Register}
        ]
    }
];
