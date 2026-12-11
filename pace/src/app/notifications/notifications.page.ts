import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

@Component({
  selector: 'app-notifications',
  imports: [IonicModule, RouterLink],
  templateUrl: './notifications.page.html',
})
export class NotificationsPage {}
