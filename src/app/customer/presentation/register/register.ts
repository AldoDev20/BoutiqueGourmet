import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../../shared/services/translation.service';
import { CustomerService } from '../../application/services/customer.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: []
})
export class RegisterComponent {
  public translationService = inject(TranslationService);
  private customerService = inject(CustomerService);
  private router = inject(Router);

  // Form Fields Signals
  public fullName = signal('');
  public email = signal('');
  public password = signal('');
  public confirmPassword = signal('');

  // Status Signals
  public isLoading = signal(false);
  public errorMessage = signal<string | null>(null);

  public onRegister(event: Event): void {
    event.preventDefault();
    this.errorMessage.set(null);

    const nameVal = this.fullName().trim();
    const emailVal = this.email().trim();
    const passVal = this.password();
    const confirmVal = this.confirmPassword();

    // Validations
    if (!nameVal || !emailVal || !passVal || !confirmVal) {
      this.errorMessage.set(
        this.translationService.currentLang() === 'es'
          ? 'Por favor, complete todos los campos obligatorios.'
          : 'Please fill in all required fields.'
      );
      return;
    }

    if (passVal !== confirmVal) {
      this.errorMessage.set(
        this.translationService.currentLang() === 'es'
          ? 'Las contraseñas no coinciden.'
          : 'Passwords do not match.'
      );
      return;
    }

    this.isLoading.set(true);

    // Split Full Name into First and Last Name
    const parts = nameVal.split(/\s+/);
    const firstName = parts[0] || '';
    const lastName = parts.slice(1).join(' ') || '';

    this.customerService.registerCustomer({
      firstName,
      lastName,
      email: emailVal,
      documentNumber: '',
      phone: '',
      pictureUrl: ''
    }).subscribe({
      next: () => {
        this.isLoading.set(false);
        // Automatically logged in and redirect to profile page
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error('Registration failed:', err);
        this.errorMessage.set(
          err.error?.message || 
          (this.translationService.currentLang() === 'es'
            ? 'Error al crear la cuenta. Por favor, intente de nuevo.'
            : 'Failed to create account. Please try again.')
        );
      }
    });
  }
}
