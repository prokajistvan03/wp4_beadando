import { inject, Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly router = inject(Router);

  public logout(): void {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/login');
  }
}
