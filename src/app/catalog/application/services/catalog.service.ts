import { Injectable, signal, inject, computed } from '@angular/core';
import { PRODUCT_REPOSITORY } from '../../domain/repositories/product.repository';
import { Product } from '../../domain/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private productRepository = inject(PRODUCT_REPOSITORY);

  // Signals
  private productsSignal = signal<Product[]>([]);
  public selectedProductSignal = signal<Product | undefined>(undefined);
  public selectedCategoriesSignal = signal<string[]>([]);
  public searchTermSignal = signal<string>('');

  // Computed Values
  public products = computed(() => this.productsSignal());
  
  public filteredProducts = computed(() => {
    let products = this.productsSignal();
    const search = this.searchTermSignal().trim().toLowerCase();
    const selected = this.selectedCategoriesSignal();
    
    // 1. Filter by Search Term (Name, Description, SKU)
    if (search) {
      products = products.filter(product => {
        const nameMatch = product.name?.toLowerCase().includes(search);
        const descMatch = product.description?.toLowerCase().includes(search);
        const skuMatch = product.sku?.toLowerCase().includes(search);
        return nameMatch || descMatch || skuMatch;
      });
    }
    
    // 2. Filter by Selected Categories (Resilient search, supporting ES/EN and case-insensitivity)
    if (selected.length === 0) return products;
    
    return products.filter(product => {
      if (!product.category || !product.category.name) return false;
      const catName = product.category.name.toLowerCase();
      
      return selected.some(selKey => {
        if (selKey === 'Café') {
          return catName.includes('café') || catName.includes('cafe') || catName.includes('coffee');
        }
        if (selKey === 'Chocolate') {
          return catName.includes('chocolate');
        }
        if (selKey === 'Pisco') {
          return catName.includes('pisco');
        }
        return catName === selKey.toLowerCase();
      });
    });
  });

  constructor() {
    this.loadProducts();
  }

  public loadProducts(): void {
    this.productRepository.getProducts().subscribe({
      next: (products) => this.productsSignal.set(products),
      error: (err) => console.error('Error loading products in CatalogService:', err)
    });
  }

  public selectProduct(id: number): void {
    this.selectedProductSignal.set(undefined);
    this.productRepository.getProductById(id).subscribe({
      next: (product) => this.selectedProductSignal.set(product),
      error: (err) => {
        console.error('Error loading product by ID in CatalogService:', err);
        this.selectedProductSignal.set(undefined);
      }
    });
  }

  public toggleCategoryFilter(categoryKey: string): void {
    this.selectedCategoriesSignal.update(selected => {
      if (selected.includes(categoryKey)) {
        return selected.filter(c => c !== categoryKey);
      } else {
        return [...selected, categoryKey];
      }
    });
  }

  public clearFilters(): void {
    this.selectedCategoriesSignal.set([]);
    this.searchTermSignal.set('');
  }
}
