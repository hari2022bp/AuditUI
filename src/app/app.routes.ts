import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Landingpage } from './landingpage/landingpage';
import { Entity } from './entity/entity';
import { Audit } from './audit/audit';
import { AddEntity } from './add-entity/add-entity';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'login',
        component: Login,
    },
    {
        path: 'landingpage',
        loadComponent: ()=> import('./landingpage/landingpage').then(m=>m.Landingpage),
        children:[
            {
                path:'entity',
                component:Entity
            },
            {
                path:'audit',
                component:Audit
            },
            {
                path:'add-entity',
                component:AddEntity
            }
        ]
    },
];
