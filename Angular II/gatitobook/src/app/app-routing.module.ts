import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {path:'', pathMatch:'full', redirectTo:'home'},
  {path: 'home', loadChildren:()=> import('./home/home.module').then(o=> o.HomeModule)},
  {path: 'animais', loadChildren:()=> import('./animais/animais.module').then(o=> o.AnimaisModule)}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
