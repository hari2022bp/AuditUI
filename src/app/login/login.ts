import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { user } from '../models/user.model';
import { AuthService } from './auth.service';
import { CookieService } from 'ngx-cookie-service';
import { LoginResponse } from '../models/login-response.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginForm: FormGroup;
  user: user = {
    email: '',
    password: ''
  };
  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
  authService = inject(AuthService);
  cookieService = inject(CookieService);
  _router=inject(Router);
  onSubmit() {
    if (this.loginForm.valid) {
      this.user.email = this.loginForm.get("email")?.value;
      this.user.password = this.loginForm.get("password")?.value;
      // this.authService.login(this.user).subscribe({
      //   next: (response:LoginResponse) => {
      //     this.cookieService.set('Authorization', `Bearer ${response.token}`, undefined, '/', undefined, true, 'Strict');
          
      //   }
      // });
      this._router.navigate(['landingpage']);
      console.log('Login data:', this.user);
    }
  }
}

