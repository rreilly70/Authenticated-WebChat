import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {NgWebchatComponent} from './components/ng-webchat/ng-webchat.component';
import { MsalGuard } from '@azure/msal-angular';


const routes: Routes = [
  { path: 'webChat', component: NgWebchatComponent, canActivate : [MsalGuard] },
  { path: '', redirectTo: 'webChat', pathMatch: 'full'},
  { path: '**', redirectTo: '/' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
