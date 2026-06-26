import { Routes } from '@angular/router';
import { Registro } from './registro/registro';
import { Login } from './login/login';
import { ListaProdutos } from './lista-produtos/lista-produtos';
import { EditarProdutoComponent } from './editar-produto/editar-produto';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'lista-produtos', component: ListaProdutos, canActivate: [authGuard] },
  { path: 'produtos/editar/:id', component: EditarProdutoComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' },
];
