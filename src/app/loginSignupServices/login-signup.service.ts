import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginSignupService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient, private router: Router) { }

  userLogin(data:any): Observable<any> {
    return this.http.post("http://localhost:3000/login", data, { withCredentials: true }).pipe(tap((res:any) => {
      if(res.token) {
        this.setToken(res.token);
        this.isAuthenticatedSubject.next(true);
      }
    }))
  }

  userSignUp(data: any): Observable<any> {
    return this.http.post("http://localhost:3000/register", data, { withCredentials: true }).pipe(tap((res: any) => {
      if(res.token) {
        this.setToken(res.token);
        this.isAuthenticatedSubject.next(true);
      }
    }))
  }

  userLogout() {
    this.removeToken();
    this.router.navigateByUrl("/login");
  }

  setToken(token: string) {
    localStorage.setItem("authToken", token)
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  removeToken(): void {
    localStorage.removeItem('authToken');
    this.isAuthenticatedSubject.next(false);
  }
}
