import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Switch } from './switch/switch';

const routes: Routes = [
  {path:'',component:Switch}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
