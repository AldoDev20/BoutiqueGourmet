import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../sales/application/services/cart.service';
import { CatalogService } from '../../application/services/catalog.service';
import { TranslationService } from '../../../shared/services/translation.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrls: []
})
export class ProductListComponent {
  public cartService = inject(CartService);
  public catalogService = inject(CatalogService);
  public translationService = inject(TranslationService);

  public addedProductIds = new Set<number>();

  public addToCart(product: any): void {
    this.cartService.addToCart(product);
    this.addedProductIds.add(product.id);
    this.addedProductIds = new Set(this.addedProductIds); // Trigger change detection
    setTimeout(() => {
      this.addedProductIds.delete(product.id);
      this.addedProductIds = new Set(this.addedProductIds); // Trigger change detection
    }, 2000);
  }

  categories = [
    { id: 1, key: 'Café', translationKey: 'filter.category.coffee' },
    { id: 2, key: 'Chocolate', translationKey: 'filter.category.chocolate' },
    { id: 3, key: 'Pisco', translationKey: 'filter.category.pisco' }
  ];

  public onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.catalogService.searchTermSignal.set(input.value);
  }

  public clearSearch(): void {
    this.catalogService.searchTermSignal.set('');
  }

  public clearAllFilters(): void {
    this.catalogService.clearFilters();
  }
}
