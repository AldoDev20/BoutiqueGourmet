import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { bootstrapApple, bootstrapGoogle } from '@ng-icons/bootstrap-icons';
import { TranslationService } from '../../../shared/services/translation.service';
import { CustomerService } from '../../application/services/customer.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgIcon],
  providers: [provideIcons({ bootstrapApple, bootstrapGoogle })],
  templateUrl: './login.html',
  styleUrls: []
})
export class LoginComponent {
  public translationService = inject(TranslationService);
  public customerService = inject(CustomerService);
  private router = inject(Router);

  public email = signal<string>('');
  public password = signal<string>('');
  public rememberMe = signal<boolean>(false);
  public showPassword = signal<boolean>(false);
  public isLoading = signal<boolean>(false);
  public errorMessage = signal<string | undefined>(undefined);

  public togglePasswordVisibility(): void {
    this.showPassword.update(v => !v);
  }

  public onSubmit(event: Event): void {
    event.preventDefault();
    this.errorMessage.set(undefined);
    
    const inputEmail = this.email().trim();
    const inputPassword = this.password().trim();
    if (!inputEmail || !inputPassword) return;

    this.isLoading.set(true);

    this.customerService.login(inputEmail, inputPassword).subscribe({
      next: (customer) => {
        this.isLoading.set(false);
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error('Login error:', err);
        this.errorMessage.set(
          this.translationService.currentLang() === 'es'
            ? 'Credenciales incorrectas o cliente no encontrado.'
            : 'Incorrect credentials or customer not found.'
        );
      }
    });
  }

  public googleLogin(): void {
    // Real OAuth2 Spring Boot Google OAuth2 redirect flow
    window.location.href = 'http://20.220.11.90:8080/boutique_gourmet/oauth2/authorization/google';
  }
}
