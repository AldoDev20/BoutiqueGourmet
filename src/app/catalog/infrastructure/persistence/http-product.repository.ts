import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { Product } from '../../domain/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class HttpProductRepository implements ProductRepository {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/products';

  private mapProduct(p: any): Product {
    return {
      ...p,
      min_stock: p.minStock !== undefined ? p.minStock : p.min_stock
    };
  }

  public getProducts(): Observable<Product[]> {
    return this.http.get<any[]>(this.baseUrl).pipe(
      map(products => products.map(p => this.mapProduct(p)))
    );
  }

  public getProductById(id: number): Observable<Product> {
    return this.http.get<any>(`${this.baseUrl}/${id}`).pipe(
      map(p => this.mapProduct(p))
    );
  }
}
