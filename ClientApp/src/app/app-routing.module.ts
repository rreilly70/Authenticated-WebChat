import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DirectLineComponent} from './components/direct-line/direct-line.component';
import {NgWebchatComponent} from './components/ng-webchat/ng-webchat.component';


const routes: Routes = [
  { path: '', component: NgWebchatComponent, pathMatch: 'full' },
  { path: '**', redirectTo: '/' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
