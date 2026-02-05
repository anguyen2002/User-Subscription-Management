import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { SubscriptionService } from '../services/subscription.service';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { Subscription } from '../models/subscription';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-subscription',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './user-subscription.component.html',
  styleUrl: './user-subscription.component.scss'
})
export class UserSubscriptionComponent implements OnInit{
  users$!: Observable<User[]>;
  subscriptions$!: Observable<Subscription[]>;
  selectedUser?: User;
  constructor(private userService: UserService, private subService: SubscriptionService){
  }

  ngOnInit(): void {
    this.users$ = this.userService.getUsers();
  }

  selectUser(user: User) {
    this.selectedUser = user;
    this.subscriptions$ = this.subService.getByUser(user.id);
  }
}
