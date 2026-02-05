import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserSubscriptionComponent } from './user-subscription/user-subscription.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserSubscriptionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'frontend';
}
