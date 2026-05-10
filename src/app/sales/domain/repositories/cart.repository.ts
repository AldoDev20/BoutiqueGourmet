import { InjectionToken } from '@angular/core';
import { CartItem } from '../models/cart-item.model';

export interface CartRepository {
  getCart(): CartItem[];
  saveCart(items: CartItem[]): void;
  clearCart(): void;
}

export const CART_REPOSITORY = new InjectionToken<CartRepository>('CartRepository');
