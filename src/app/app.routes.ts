import { Routes } from '@angular/router';
import { LoginSignupComponent } from './login-signup/login-signup.component';
import { ProfileComponent } from './profile/profile.component';
// import { authGuard } from './services/auth.guard';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {
        path: "", redirectTo: "login", pathMatch: 'full'
    },
    {
        path: 'login', component: LoginSignupComponent
    },
    {
        path: 'dashboard',
        component: HeaderComponent,
        children: [
            {
                path: "",
                redirectTo: "home",
                pathMatch: "full"
            },
            {
                path: "home",
                component: HomeComponent
            },
            {
                path: "profile",
                component: ProfileComponent
            }
        ]

    }
];
