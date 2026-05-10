import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CartService } from '../../../sales/application/services/cart.service';
import { TranslationService } from '../../services/translation.service';
import { CustomerService } from '../../../customer/application/services/customer.service';
import { CatalogService } from '../../../catalog/application/services/catalog.service';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  public cartService = inject(CartService);
  public translationService = inject(TranslationService);
  public customerService = inject(CustomerService);
  public catalogService = inject(CatalogService);
  private router = inject(Router);

  // Responsive mobile menu state
  public isMobileMenuOpen = signal<boolean>(false);

  public toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  public closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  public filterAndNavigate(category: string): void {
    this.catalogService.selectedCategoriesSignal.set([category]);
    this.closeMobileMenu();
    this.router.navigate(['/catalog']);
  }

  public showAllAndNavigate(): void {
    this.catalogService.clearFilters();
    this.closeMobileMenu();
    this.router.navigate(['/catalog']);
  }
}
