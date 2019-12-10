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
    [ '/directline/bottoken', ['api://{YOUR CLIENT ID}/api-access']]
  ];

  const isIE = window.navigator.userAgent.indexOf('MSIE ') > -1 || window.navigator.userAgent.indexOf('Trident/') > -1;

@NgModule({
  declarations: [
    AppComponent,
    NgWebchatComponent
  ],
  imports: [
   MsalModule.forRoot({
      clientID: '{YOUR CLIENT ID}',
      authority: 'https://login.microsoftonline.com/{YOUR TENANT ID}/',
      validateAuthority: true,
      cacheLocation : 'localStorage',
      storeAuthStateInCookie: isIE, // set to true for IE 11
      navigateToLoginRequestUrl: true,
      popUp: !isIE,
      consentScopes: [ '{CONSENT SCOPE}'],
      unprotectedResources: ['https://www.microsoft.com/en-us/'],
      protectedResourceMap: protectedResourceMap,
      logger: loggerCallback,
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
