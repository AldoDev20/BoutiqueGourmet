import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem } from '../../domain/models/cart-item.model';
import { CART_REPOSITORY } from '../../domain/repositories/cart.repository';
import { CustomerService } from '../../../customer/application/services/customer.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartRepository = inject(CART_REPOSITORY);
  private http = inject(HttpClient);
  private customerService = inject(CustomerService);

  // Signals - initialized from persistent repository storage
  private cartItemsSignal = signal<CartItem[]>(this.cartRepository.getCart());
  public isCartOpen = signal<boolean>(false);

  // Computed Values
  public items = computed(() => this.cartItemsSignal());
  public itemCount = computed(() => this.cartItemsSignal().reduce((acc, item) => acc + item.quantity, 0));
  public subtotal = computed(() => this.cartItemsSignal().reduce((acc, item) => acc + (item.product.price * item.quantity), 0));
  
  // Hardcoded shipping for demo purposes
  public shipping = signal<number>(15.00);
  public total = computed(() => this.subtotal() + this.shipping());

  constructor() {
    // Sync cart from remote database if customer is available
    this.syncCartFromRemote();
  }

  private syncCartFromRemote(): void {
    const customer = this.customerService.currentCustomer();
    if (customer) {
      this.http.get<any[]>(`/api/cart/${customer.id}`).subscribe({
        next: (remoteItems) => {
          if (remoteItems && remoteItems.length > 0) {
            // Map remote schema to local CartItem structure
            const mapped: CartItem[] = remoteItems.map(ri => ({
              id: ri.id,
              quantity: ri.quantity,
              product: ri.product
            }));
            this.cartItemsSignal.set(mapped);
            this.cartRepository.saveCart(mapped);
          }
        },
        error: (err) => {
          console.warn('Unable to sync remote cart (CORS/Offline), using robust localStorage cache:', err);
        }
      });
    }
  }

  public toggleCart() {
    this.isCartOpen.update(v => !v);
  }

  public openCart() {
    this.isCartOpen.set(true);
  }

  public closeCart() {
    this.isCartOpen.set(false);
  }

  public addToCart(product: any, quantity: number = 1) {
    this.cartItemsSignal.update(items => {
      const existing = items.find(item => item.product.id === product.id);
      let updatedItems: CartItem[];
      if (existing) {
        updatedItems = items.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedItems = [...items, { id: Date.now(), quantity, product }];
      }
      this.cartRepository.saveCart(updatedItems);
      return updatedItems;
    });

    // Remote Sync (Fire and forget, with warning log fallback)
    const customer = this.customerService.currentCustomer();
    if (customer) {
      this.http.post(`/api/cart/${customer.id}/items/${product.id}?quantity=${quantity}`, {}).subscribe({
        error: (err) => console.warn('Remote cart add sync skipped (offline/unauthenticated):', err.message)
      });
    }
  }

  public removeFromCart(productId: number) {
    // To remove, we can sync by setting quantity to 0 or calling delete if available
    this.cartItemsSignal.update(items => {
      const updatedItems = items.filter(item => item.product.id !== productId);
      this.cartRepository.saveCart(updatedItems);
      return updatedItems;
    });

    const customer = this.customerService.currentCustomer();
    if (customer) {
      // In Spring cart controllers, removing an item or setting to 0 quantity handles deletion
      this.http.post(`/api/cart/${customer.id}/items/${productId}?quantity=0`, {}).subscribe({
        error: (err) => console.warn('Remote cart remove sync skipped:', err.message)
      });
    }
  }

  public updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    // Calculate difference to sync delta, or sync full quantity
    const currentItem = this.cartItemsSignal().find(item => item.product.id === productId);
    const delta = currentItem ? (quantity - currentItem.quantity) : quantity;

    this.cartItemsSignal.update(items => {
      const updatedItems = items.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      );
      this.cartRepository.saveCart(updatedItems);
      return updatedItems;
    });

    const customer = this.customerService.currentCustomer();
    if (customer) {
      this.http.post(`/api/cart/${customer.id}/items/${productId}?quantity=${delta}`, {}).subscribe({
        error: (err) => console.warn('Remote cart quantity update sync skipped:', err.message)
      });
    }
  }

  public clearCart() {
    this.cartItemsSignal.set([]);
    this.cartRepository.clearCart();
    // No explicit clear endpoint, but checkout clears the session cart on the server side
  }
}
