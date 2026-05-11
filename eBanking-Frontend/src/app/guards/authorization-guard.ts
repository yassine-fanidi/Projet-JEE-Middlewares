import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';

export const authorizationGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredRole = route.data['role'];

  if(authService.roles && authService.roles.includes(requiredRole)){
    return true;
  }
  else {
    router.navigateByUrl("/admin/notAuthorized")
    return false
  }
};
