import { inject, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { LoginRequest } from '../../models/auth.model';

@Component({
  imports: [FormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
  protected username = '';
  protected password = '';
  public errorMessage: string | null = null;

  public login(): void {
    const credentials: LoginRequest = {
      username: this.username,
      password: this.password,
    };

    this.userService.loginUser(credentials).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.router.navigateByUrl('/dashboard');
      },
      error: () => {
        this.errorMessage = 'Sikertelen bejelentkezés';
      }
    });
  }

  public clearError() {
    this.errorMessage = null;
  }
}
