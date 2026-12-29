import { CanActivateFn, Router } from '@angular/router';
import { Authgoogle } from './services/authgoogle';
import { inject } from '@angular/core';
import { Profile } from './components/landingpage/profile.model';

export const authGuard: CanActivateFn = (route, state) => {
  const loginService: Authgoogle = inject(Authgoogle);
  const router: Router = inject(Router);

  const loggedProfile: Profile = loginService.getLoggedProfile();

  if (loggedProfile) {
    return true;
  }

  router.navigate(['']);

  return false;
};
