import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';

export const authenticationGuard: CanActivateFn = (route, state) => {
// 1. Injection des dépendances
  const authService = inject(AuthService);
  const router = inject(Router);

  // 2. Vérification de l'état
  if (authService.isAuthenticated) {
    return true; // Accès autorisé
  } else {
    // 3. Redirection vers login (optionnel : passer l'URL actuelle pour y revenir après)
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false; // Accès refusé
  }
};
