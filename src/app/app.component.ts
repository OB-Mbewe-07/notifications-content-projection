import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotificationBannerParent } from './Project 1/ParentComponent/parent.component';
import { ProfileCardParent } from "./Project 2/ParentComponent/parent.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NotificationBannerParent, ProfileCardParent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'notification-content-projection';
}
