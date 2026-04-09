import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonInput, IonButton, IonCard, IonCardContent, IonItem, IonIcon } from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
import { eyeOffOutline, eyeOutline, lockClosedOutline, mailOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, RouterLink, CommonModule, FormsModule, IonInput, IonButton, IonCard, IonCardContent, IonItem, IonIcon]
})
export class LoginPage implements OnInit {

  email = '';
  password = '';
  name = '';
  showPassword = false;
  loading = false;

  constructor(private api: ApiService, private router: Router,private auth:AuthService) {
    addIcons({
      'lock-closed-outline': lockClosedOutline,
      'mail-outline': mailOutline,
      'eye-outline': eyeOutline,
      'eye-off-outline': eyeOffOutline
    });
  }

  ngOnInit() {
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
    if (!this.email || !this.password) {
      alert('Please fill all fields');
      return;
    }

    this.loading = true;

    this.api.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.auth.login(res.token, res.user);
        alert('Login successful ✅');
        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        this.loading = false;
        alert(err.error?.message || 'Registration failed ❌');
      }
    });
  }

}
