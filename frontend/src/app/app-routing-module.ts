import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ListarProdutos } from './components/produtos/listar-produtos/listar-produtos';
import { CadastrarProduto } from './components/produtos/cadastrar-produto/cadastrar-produto';
import { AtualizarProduto } from './components/produtos/atualizar-produto/atualizar-produto';
import { Camisetas } from './components/camisetas/camisetas';

const routes: Routes = [
  {path:'', component:Home},
  {path:'camisetas', component:Camisetas},
  {path:'produtos', component:ListarProdutos},
  {path:'produtos/cadastrar', component:CadastrarProduto},
  {path: 'produtos/atualizar/:id',component:AtualizarProduto}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
