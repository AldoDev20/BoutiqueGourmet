import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { TranslationService } from '../../../shared/services/translation.service';
import { CustomerService } from '../../application/services/customer.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.html',
  styleUrls: []
})
export class ProfileComponent implements OnInit {
  public translationService = inject(TranslationService);
  public customerService = inject(CustomerService);
  private router = inject(Router);

  public ngOnInit(): void {
    if (!this.customerService.currentCustomer()) {
      this.router.navigate(['/login']);
    }
  }

  public logout(): void {
    this.customerService.logout();
    this.router.navigate(['/login']);
  }
}
