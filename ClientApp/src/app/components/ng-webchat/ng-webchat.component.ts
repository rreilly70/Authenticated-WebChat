import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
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
export class NgWebchatComponent implements OnInit {
  @ViewChild('botWindow', { static: true }) botWindowElement: ElementRef;
  chatConfig$: ChatConfig;

  constructor(private directLineService: DirectLineService) {

  }

  public ngOnInit(): void {
    this.directLineService.getDirectLine().subscribe(
      (data: ChatConfig) => { this.chatConfig$ = data; },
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



}
