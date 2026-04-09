
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonRouterLink, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonButton, IonPopover } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, mailSharp, personCircleOutline } from 'ionicons/icons';
import { AuthService } from './services/auth.service';
import { AsyncPipe } from '@angular/common';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [RouterLink, IonApp, AsyncPipe, IonSplitPane, IonMenu, IonContent, IonList, IonMenuToggle, IonItem, IonLabel, IonRouterLink, IonRouterOutlet, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonButton, IonIcon, IonPopover],
})
export class AppComponent {

  @ViewChild('popover') popover!: IonPopover;

  public appPages = [
    { title: 'Dashboard', url: '/', icon: 'mail' },
    { title: 'Users', url: '/users', icon: 'mail' },
    { title: 'Orders', url: '/orders', icon: 'paper-plane' },
  ];

  public auth = inject(AuthService);
  user: any = {};

  constructor() {
    addIcons({ mailOutline, mailSharp, 'person-circle-outline': personCircleOutline });
  }

  ngOnInit() {
    this.auth.checkAuth();
    this.auth.user$.subscribe((res) => {
      this.user = res;
    })
  }

  async logout() {
    await this.popover.dismiss();
    this.auth.logout();
  }

}
