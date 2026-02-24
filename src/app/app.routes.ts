import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Layout } from './layout/layout';
import { PaginasWeb } from './paginas-web/paginas-web';
import { Formulario } from './formulario/formulario';
import { NuevoFormulario } from './nuevo-formulario/nuevo-formulario';
import { NuevaCategoria } from './nueva-categoria/nueva-categoria';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' }, // Al entrar, manda al login
  { path: 'login', component: Login },
  { path: '', component:Layout,
    children:[
      {path:'dashboard',component: Dashboard},
      {path:'paginas-web', component: PaginasWeb},
      {path:'formulario', component:Formulario},
      {path:'nuevo-formulario', component: NuevoFormulario}
    ]
   }
];
