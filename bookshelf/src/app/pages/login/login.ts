import { Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  returnUrl = computed(() => this.route.snapshot.queryParamMap.get('returnUrl') ?? '/inicio');

  constructor() {
    effect(() => {
      console.log(`[Login] returnUrl: ${this.returnUrl()}`);
    });
  }

  loginAsReader() {
    this.authService.loginAsReader();
    this.router.navigateByUrl(this.returnUrl());
  }

  loginAsAdmin() {
    this.authService.loginAsAdmin();
    this.router.navigateByUrl(this.returnUrl());
  }
}
