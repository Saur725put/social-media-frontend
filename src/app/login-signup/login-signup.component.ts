import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginSignupService } from '../loginSignupServices/login-signup.service';

@Component({
  selector: 'app-login-signup',
  imports: [CommonModule, FormsModule],
  templateUrl: './login-signup.component.html',
  styleUrl: './login-signup.component.css'
})
export class LoginSignupComponent implements OnInit {  
  defaultVal = "login";
  @Output() isLoggedIn = new EventEmitter<boolean>();

  
  getAuth(val:any) {
    if(val === "signUp") this.defaultVal = "signUp";
    else this.defaultVal = "login";
    console.log(this.defaultVal);
  }
  constructor(private http: HttpClient, private route:Router, private _loginSignUpService: LoginSignupService){}
  ngOnInit(){}

  userLogin: any = {
    email: '',
    password: ''
  }

  userSignUp: any = {
    headline: '',
    name: '',
    email: '',
    address: '',
    password: '',
  }

  login() {
    this._loginSignUpService.userLogin(this.userLogin).subscribe((res: any) => { 
        if (res.success === true) {
            console.log('Login successful, navigating to profile.');
            this.isLoggedIn.emit(true);
            this.route.navigateByUrl('dashboard');
        } else {
            console.error("Login failed:", res.message || "Unknown error");
        }
      },
    );
  }

  SignUp() {
    console.log(this.userSignUp);
    this._loginSignUpService.userSignUp(this.userSignUp).subscribe((res:any) => {
      if(res.success === true) {
        this.route.navigateByUrl('dashboard');
      }
    })
  }
}

