import { Component } from '@angular/core';
import { NotificationBannerChild } from '../ChildComponent/child.component';

@Component({
  standalone: true,
  selector: 'app-notification-parent',
  imports: [NotificationBannerChild],
  template: ` <div class="container">
    <h1>Notification Banner</h1>

    <app-notification-banner type="success">
      File has been updated successfully
    </app-notification-banner>

    <app-notification-banner type="warning">
      File might have been updated without your permission
    </app-notification-banner>

    <app-notification-banner type="error">
      Could not reach the server
    </app-notification-banner>
  </div>`,
  styleUrl: './parent.component.css',
})
export class NotificationBannerParent {}
