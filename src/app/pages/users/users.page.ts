import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonButton, IonList, IonItem, IonLabel, IonToggle, IonIcon } from '@ionic/angular/standalone';
import { ApiService, User } from '../../services/api.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.page.html',
  styleUrls: ['./users.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, IonButton, IonList, IonItem, IonLabel, IonToggle, IonIcon],
})
export class UsersPage implements OnInit {
  users: User[] = [];
  newUser: Partial<User> = {};

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.api.getUsers().subscribe({
      next: (res: any) => (this.users = res),
      error: (err: any) => console.error(err),
    });
  }

  createUser() {
    if (!this.newUser.name || !this.newUser.email) return;

    this.api.createUser(this.newUser).subscribe({
      next: (res: any) => {
        this.users.push(res);
        this.newUser = {};
      },
      error: (err: any) => console.error(err),
    });
  }

  toggleActive(user: User) {
    if (!user._id) return;
    const payload = {
      name:user?.name,
      email:user?.email,
    }
    this.api.updateUser(user._id, { ...payload, isActive: !user.isActive }).subscribe({
      next: (res: any) => {
        user.isActive = res.isActive;
      },
      error: (err: any) => console.error(err),
    });
  }

  deleteUser(user: User) {
    if (!user._id) return;
    this.api.deleteUser(user._id).subscribe({
      next: () => {
        this.users = this.users.filter((u) => u._id !== user._id);
      },
      error: (err: any) => console.error(err),
    });
  }
}
