import { Injectable } from '@angular/core';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CartItem } from '../../domain/models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageCartRepository implements CartRepository {
  private readonly STORAGE_KEY = 'boutique_gourmet_cart';

  public getCart(): CartItem[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading from localStorage', e);
      return [];
    }
  }

  public saveCart(items: CartItem[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }

  public clearCart(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (e) {
      console.error('Error clearing localStorage', e);
    }
  }
}
