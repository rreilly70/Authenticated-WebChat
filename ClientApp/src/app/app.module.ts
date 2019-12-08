import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DirectLineService } from './services/direct-line.service';
import {NgWebchatComponent} from './components/ng-webchat/ng-webchat.component';


@NgModule({
  declarations: [
    AppComponent,
    NgWebchatComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [DirectLineService],
  bootstrap: [AppComponent]
})
export class AppModule { }
