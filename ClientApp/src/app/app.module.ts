import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MsalModule, MsalInterceptor } from '@azure/msal-angular';
import { DirectLineService } from './services/direct-line.service';
import {NgWebchatComponent} from './components/ng-webchat/ng-webchat.component';

export function loggerCallback(logLevel, message, piiEnabled) {
  console.log('client logging' + message);
}

export const protectedResourceMap: [
  string,
  string[]][] = [
    [ 'https://localhost:5001/directline/bottoken', ['api://7e5df28e-dc8b-4c66-8143-ff6b116a5805/api-access']]
  ];

  const isIE = window.navigator.userAgent.indexOf('MSIE ') > -1 || window.navigator.userAgent.indexOf('Trident/') > -1;

@NgModule({
  declarations: [
    AppComponent,
    NgWebchatComponent
  ],
  imports: [
   MsalModule.forRoot({
      clientID: '7e5df28e-dc8b-4c66-8143-ff6b116a5805',
      authority: 'https://login.microsoftonline.com/c8843a30-0a8e-46eb-b249-4069964aa1eb/',
      validateAuthority: true,
      /* redirectUri: 'https://localhost:5001/', */
      cacheLocation : 'localStorage',
      storeAuthStateInCookie: isIE, // set to true for IE 11
      /* postLogoutRedirectUri: 'https://localhost:5001/', */
      navigateToLoginRequestUrl: true,
      popUp: !isIE,
      consentScopes: [ 'api://7e5df28e-dc8b-4c66-8143-ff6b116a5805/api-access'],
      unprotectedResources: ['https://www.microsoft.com/en-us/'],
      protectedResourceMap: protectedResourceMap,
      logger: loggerCallback,
      /* correlationId: '1234', */
      piiLoggingEnabled: false
    }),
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [DirectLineService,  {
    provide: HTTP_INTERCEPTORS,
    useClass: MsalInterceptor,
    multi: true
  } ],
  bootstrap: [AppComponent]
})
export class AppModule { }
