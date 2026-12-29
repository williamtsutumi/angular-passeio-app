import { Component } from '@angular/core';
import { Profile } from './profile.model';
import { Router } from '@angular/router';
import { Authgoogle } from '../../services/authgoogle';

@Component({
  selector: 'app-landingpage',
  standalone: false,
  styleUrl: './landingpage.scss',
  templateUrl: './landingpage.html',
})
export class Landingpage {

  profile: Profile | undefined;

  constructor(private router: Router, private loginService: Authgoogle) {}

  navegar() {
    this.router.navigate(['/paginas/galeria']);
  }

  logarComGoogle() {
    this.loginService.login();
  }

  isLoggedIn() {
    this.profile = this.loginService.getLoggedProfile();
    return !!this.profile;
  }
}
