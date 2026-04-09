import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButton, IonCard, IonCardContent, IonItem, IonIcon } from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
import { lockClosedOutline, mailOutline, personOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, RouterLink, FormsModule, IonInput, IonButton, IonCard, IonCardContent, IonItem, IonIcon]
})
export class SignupPage {

  name = '';
  email = '';
  password = '';
  loading = false;
  showPassword = false;

  constructor(private api: ApiService, private router: Router) {
     addIcons({
      'person-outline': personOutline,
      'mail-outline': mailOutline,
      'lock-closed-outline': lockClosedOutline,
    });
  }

  register() {
    if (!this.name || !this.email || !this.password) {
      alert('Please fill all fields');
      return;
    }

    this.loading = true;

    this.api.register({
      name: this.name,
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.loading = false;
        alert('Registration successful ✅');

        this.router.navigate(['/login']);
      },
      error: (err:any) => {
        this.loading = false;
        alert(err.error?.message || 'Registration failed ❌');
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

}
