import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {BroadcastService} from '@azure/msal-angular';
import { MsalService} from '@azure/msal-angular';
import {Subscription} from 'rxjs/Subscription';
import { DirectLineService } from '../../services/direct-line.service';
import { ChatConfig } from 'src/app/models/ChatConfig';

/**
 * Declares the WebChat property on the window object.
 */
declare global {
  interface Window {
    WebChat: any;
  }
}

window.WebChat = window.WebChat || {};

@Component({
  selector: 'app-ng-webchat',
  templateUrl: './ng-webchat.component.html',
  styleUrls: ['./ng-webchat.component.css']
})
export class NgWebchatComponent implements OnInit, OnDestroy {
  @ViewChild('botWindow', { static: true }) botWindowElement: ElementRef;
  chatConfig$: ChatConfig;
  loggedIn: boolean;
  public userInfo: any = null;
  private subscription: Subscription;
  public isIframe: boolean;

  constructor(private directLineService: DirectLineService, private broadcastService: BroadcastService , private authService: MsalService) {
    //  This is to avoid reload during acquireTokenSilent() because of hidden iframe
    this.isIframe = window !== window.parent && !window.opener;
   if (this.authService.getUser()) {
      this.loggedIn = true;
    } else {
     this.loggedIn = false;
   }
  }

  public ngOnInit(): void {
    this.directLineService.getDirectLine().subscribe(
      (data: ChatConfig) => {
        this.chatConfig$ = data;
        this.broadcastService.subscribe('msal:loginFailure', (payload) => {
          console.log('login failure ' + JSON.stringify(payload));
          this.loggedIn = false;
        });

        this.broadcastService.subscribe('msal:loginSuccess', (payload) => {
          console.log('login success ' + JSON.stringify(payload));
          this.loggedIn = true;
        });
      },
      (err) => console.error(err),
      () => {
        const directLine = window.WebChat.createDirectLine({
          secret: this.chatConfig$.token,
          webSocket: false
        });

        window.WebChat.renderWebChat(
          {
            directLine: directLine,
            userID: this.chatConfig$.userId
          },
          this.botWindowElement.nativeElement
        );

        directLine
          .postActivity({
            from: { id: this.chatConfig$.userId, name: 'USER_NAME' },
            name: 'requestWelcomeDialog',
            type: 'event',
            value: 'token'
          })
          .subscribe(
            id => console.log(`Posted activity, assigned ID ${id}`),
            error => console.log(`Error posting activity ${error}`)
          );
      });
  }

  public ngOnDestroy(): void {
    this.broadcastService.getMSALSubject().next(1);
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

}
