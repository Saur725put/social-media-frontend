import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LoginSignupService } from '../loginSignupServices/login-signup.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-header',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  
  constructor(private _loginSignupServices: LoginSignupService, private http: HttpClient) {}

  logout() {
    this._loginSignupServices.userLogout();
  }
}
